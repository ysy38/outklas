import { randomUUID } from "node:crypto";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { migratePglite } from "./migrations";

let client: PGlite;
const rows = async <T>(query: string, params: unknown[] = []) => (await client.query<T>(query, params)).rows;

beforeAll(async () => {
  client = new PGlite();
  await migratePglite(client);
}, 120_000);

afterAll(async () => {
  await client.close();
});

describe("WordLab RLS (local PGlite; not deployed Supabase proof)", () => {
  it("enables RLS on every wl_* table and keeps client policies SELECT-only", async () => {
    const unsecured = await rows<{ relname: string }>(
      `select relname from pg_class
       where relnamespace = 'public'::regnamespace and relkind = 'r'
         and relname like 'wl_%' and not relrowsecurity`,
    );
    expect(unsecured).toEqual([]);
    const nonSelect = await rows<{ policyname: string }>(
      `select policyname from pg_policies where tablename like 'wl_%' and cmd <> 'SELECT'`,
    );
    expect(nonSelect).toEqual([]);
    const clientGrants = await rows<{ table_name: string; grantee: string; privilege_type: string }>(
      `select table_name, grantee, privilege_type
       from information_schema.role_table_grants
       where table_schema = 'public' and table_name like 'wl_%'
         and lower(grantee) in ('anon', 'authenticated', 'public')
       order by table_name, grantee, privilege_type`,
    );
    expect(clientGrants).toEqual([
      { table_name: "wl_attempts", grantee: "authenticated", privilege_type: "SELECT" },
      { table_name: "wl_sessions", grantee: "authenticated", privilege_type: "SELECT" },
      { table_name: "wl_user_mastery", grantee: "authenticated", privilege_type: "SELECT" },
    ]);
  });

  it("blocks anon and authenticated from reading unapproved packs and cross-user progress", async () => {
    const userA = randomUUID();
    const userB = randomUUID();
    await client.query("insert into profiles (id, email) values ($1, $2), ($3, $4)", [
      userA,
      `${userA}@example.test`,
      userB,
      `${userB}@example.test`,
    ]);
    await client.query(
      `insert into wl_senses (
         id, lexeme_id, lemma, pos, sense_key, definition_en, definition_tr, polarity,
         content_version, schema_version, status, pack
       ) values (
         'wl-test-sense', 'lex-test', 'test', 'noun', 'probe', 'a test definition long enough', 'test tanimi',
         'neutral', '1.0.0', 'wordlab.v1', 'staging', '{"correctOptionId":"a","acceptedVariants":["test"]}'::jsonb
       )`,
    );
    await client.query(
      `insert into wl_exercises (id, sense_id, kind, content_version, payload)
       values ('wl-test-ex', 'wl-test-sense', 'context_hunt', '1.0.0', '{"correctOptionId":"a"}'::jsonb)`,
    );
    await client.query(
      `insert into wl_user_mastery (profile_id, sense_id, state) values ($1, 'wl-test-sense', 'LEARNING'), ($2, 'wl-test-sense', 'NEW')`,
      [userA, userB],
    );
    await client.query(
      `insert into wl_sessions (id, profile_id, mode, day, slots) values ($1, $2, 'daily', '2026-12-15', '[]'::jsonb)`,
      [randomUUID(), userA],
    );

    await client.exec("GRANT SELECT ON wl_senses, wl_exercises, wl_sessions, wl_attempts, wl_user_mastery, wl_lexemes, wl_generation_runs TO anon, authenticated");

    await client.transaction(async (tx) => {
      await tx.exec("SET LOCAL ROLE anon");
      expect((await tx.query("select id from wl_senses")).rows).toEqual([]);
      expect((await tx.query("select id from wl_exercises")).rows).toEqual([]);
      expect((await tx.query("select sense_id from wl_user_mastery")).rows).toEqual([]);
    });

    await client.transaction(async (tx) => {
      await tx.exec("SET LOCAL ROLE authenticated");
      await tx.query("select set_config('request.jwt.claim.sub', $1, true)", [userA]);
      expect((await tx.query("select id from wl_senses")).rows).toEqual([]);
      expect((await tx.query("select payload from wl_exercises")).rows).toEqual([]);
      expect((await tx.query("select sense_id from wl_user_mastery")).rows).toEqual([{ sense_id: "wl-test-sense" }]);
      expect((await tx.query("select profile_id from wl_sessions")).rows).toEqual([{ profile_id: userA }]);
      await expect(tx.query("insert into wl_user_mastery (profile_id, sense_id, state) values ($1, 'wl-injected', 'MASTERED')", [userA])).rejects.toThrow(
        /row-level security|permission denied/,
      );
    });

    await client.transaction(async (tx) => {
      await tx.exec("SET LOCAL ROLE authenticated");
      await tx.query("select set_config('request.jwt.claim.sub', $1, true)", [userB]);
      const others = await tx.query("select profile_id from wl_sessions");
      expect(others.rows).toEqual([]);
      const mastery = await tx.query("select state from wl_user_mastery");
      expect(mastery.rows).toEqual([{ state: "NEW" }]);
    });
  });
});
