/** Tables the WordLab migration must create with RLS enabled. */
export const WORDLAB_SECURITY_TABLES = [
  "wl_lexemes",
  "wl_senses",
  "wl_exercises",
  "wl_sessions",
  "wl_attempts",
  "wl_user_mastery",
  "wl_generation_runs",
] as const;

/** Learner-owned rows. Authenticated users may SELECT only their own. */
export const WORDLAB_OWN_ROW_TABLES = ["wl_sessions", "wl_attempts", "wl_user_mastery"] as const;

/** Answer keys, hints, and staging packs. No client policy and no client SELECT grant. */
export const WORDLAB_CLOSED_TABLES = ["wl_lexemes", "wl_senses", "wl_exercises", "wl_generation_runs"] as const;

const CLIENT_ROLES = new Set(["anon", "authenticated", "public"]);
const WRITE_PRIVILEGES = new Set(["INSERT", "UPDATE", "DELETE", "TRUNCATE", "REFERENCES", "TRIGGER"]);

export type HostedPolicy = {
  name: string;
  /** Postgres `polcmd`: r = SELECT. */
  cmd: string;
  roles: string[];
  qual: string | null;
};

export type HostedGrant = { grantee: string; privilege: string };

export type HostedTableSecurity = {
  name: string;
  rls: boolean;
  policies: HostedPolicy[];
  grants: HostedGrant[];
};

function isSelect(cmd: string): boolean {
  return cmd === "r" || cmd.toUpperCase() === "SELECT";
}

/**
 * Fail closed unless the live catalog matches the WordLab migration:
 * RLS on every table, profile-scoped SELECT only, no client writes, no API grant on answer-key tables,
 * and a unique (session_id, exercise_id) attempt index.
 */
export function hostedWordLabSecurityErrors(
  tables: HostedTableSecurity[],
  hasSessionExerciseUniqueIndex: boolean,
): string[] {
  const errors: string[] = [];
  const byName = new Map(tables.map((table) => [table.name, table]));
  for (const name of WORDLAB_SECURITY_TABLES) {
    const table = byName.get(name);
    if (!table) errors.push(`missing table ${name}`);
    else if (!table.rls) errors.push(`RLS disabled on ${name}`);
  }
  if (!hasSessionExerciseUniqueIndex) errors.push("missing unique index wl_attempts_session_exercise");

  for (const name of WORDLAB_OWN_ROW_TABLES) {
    const table = byName.get(name);
    if (!table) continue;
    const selects = table.policies.filter((policy) => isSelect(policy.cmd));
    if (selects.length !== 1) errors.push(`${name} must have exactly one SELECT policy`);
    const policy = selects[0];
    if (policy) {
      const roles = policy.roles.map((role) => role.toLowerCase());
      if (!roles.includes("authenticated")) errors.push(`${name} SELECT policy must target authenticated`);
      if (roles.includes("anon") || roles.includes("public")) errors.push(`${name} SELECT policy includes anon or public`);
      const qual = (policy.qual ?? "").toLowerCase().replace(/\s+/g, "");
      if (!qual.includes("profile_id") || !qual.includes("auth.uid()")) {
        errors.push(`${name} SELECT policy is not bound to profile_id = auth.uid()`);
      }
    }
  }

  for (const name of WORDLAB_CLOSED_TABLES) {
    const table = byName.get(name);
    if (!table) continue;
    if (table.policies.length > 0) errors.push(`${name} must not have a client policy`);
    for (const grant of table.grants) {
      if (CLIENT_ROLES.has(grant.grantee.toLowerCase()) && grant.privilege.toUpperCase() === "SELECT") {
        errors.push(`${name} grants SELECT to ${grant.grantee}`);
      }
    }
  }

  for (const table of tables) {
    if (!table.name.startsWith("wl_")) continue;
    for (const policy of table.policies) {
      if (!isSelect(policy.cmd)) errors.push(`${table.name} policy ${policy.name} is not SELECT-only`);
    }
    for (const grant of table.grants) {
      const grantee = grant.grantee.toLowerCase();
      const privilege = grant.privilege.toUpperCase();
      if (!CLIENT_ROLES.has(grantee)) continue;
      if (WRITE_PRIVILEGES.has(privilege) || privilege === "ALL") {
        errors.push(`${table.name} grants ${privilege} to ${grant.grantee}`);
      }
      if (
        privilege === "SELECT" &&
        WORDLAB_OWN_ROW_TABLES.includes(table.name as (typeof WORDLAB_OWN_ROW_TABLES)[number]) &&
        grantee !== "authenticated"
      ) {
        errors.push(`${table.name} grants SELECT to ${grant.grantee}`);
      }
    }
  }
  return errors;
}
