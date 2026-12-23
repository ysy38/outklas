import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { and, asc, desc, eq, inArray, isNotNull, like, not, sql } from "drizzle-orm";
import { getDb } from "@/db/client";
import {
  wlAttempts,
  wlExercises,
  wlGenerationRuns,
  wlLexemes,
  wlSenses,
  wlSessions,
  wlUserMastery,
} from "@/db/wordlab-schema";
import { STARTER_VERIFIED_WORDPACKS } from "@/content/wordlab-starter";
import { WORDLAB_CONTENT_VERSION, WORDLAB_PUBLIC_APPROVALS, type WordLabPublicApproval } from "@/modules/wordlab/config";
import { hashWordPack } from "@/modules/wordlab/content-hash";
import {
  hostedWordLabSecurityErrors,
  type HostedGrant,
  type HostedPolicy,
  type HostedTableSecurity,
} from "@/modules/wordlab/hosted-security";
import {
  applyAttemptTransition,
  createInitialMastery,
  toStudyDay,
  type ExerciseAttemptKind,
  type MasteryState,
  type UserSenseMastery,
} from "@/modules/wordlab/learning";
import { resolveSignalSpans, type ResolvedSignalSpan } from "@/modules/wordlab/resonance";
import {
  gradeActiveRecall,
  type ActiveRecallSpec,
  type ContextExercise,
  type MicroReinforcement,
  type WordPack,
} from "@/modules/wordlab/schema";
import {
  buildDailySession,
  buildRevengeSession,
  type PlannedSessionSlot,
  type SessionExerciseCandidate,
} from "@/modules/wordlab/session";
import { optionShuffleSeed, shuffleOptionsBySeed } from "@/modules/wordlab/option-shuffle";
import { validateWordPack } from "@/modules/wordlab/validator";

const WORDLAB_DDL = [
  `CREATE TABLE IF NOT EXISTS wl_lexemes (
    id text PRIMARY KEY,
    lemma text NOT NULL UNIQUE,
    canonical_form text NOT NULL,
    category text NOT NULL,
    source_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
    source_pages jsonb NOT NULL DEFAULT '[]'::jsonb,
    osym_evidence_hits integer NOT NULL DEFAULT 0,
    priority_score integer NOT NULL DEFAULT 50,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS wl_senses (
    id text PRIMARY KEY,
    lexeme_id text NOT NULL,
    lemma text NOT NULL,
    pos text NOT NULL,
    sense_key text NOT NULL,
    definition_en text NOT NULL,
    definition_tr text NOT NULL,
    polarity text NOT NULL,
    content_version text NOT NULL,
    schema_version text NOT NULL,
    status text NOT NULL DEFAULT 'staging',
    priority_score integer NOT NULL DEFAULT 50,
    pack json NOT NULL,
    review_evidence jsonb,
    editorial_notes text,
    reviewed_by uuid,
    reviewed_at timestamptz,
    run_id text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS wl_senses_status_priority ON wl_senses (status, priority_score)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS wl_senses_lemma_pos_key ON wl_senses (lemma, pos, sense_key)`,
  `CREATE TABLE IF NOT EXISTS wl_exercises (
    id text PRIMARY KEY,
    sense_id text NOT NULL,
    kind text NOT NULL,
    domain text,
    content_version text NOT NULL,
    payload json NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS wl_exercises_sense_kind ON wl_exercises (sense_id, kind)`,
  `CREATE TABLE IF NOT EXISTS wl_sessions (
    id uuid PRIMARY KEY,
    profile_id uuid NOT NULL,
    mode text NOT NULL,
    day text NOT NULL,
    status text NOT NULL DEFAULT 'active',
    slots jsonb NOT NULL,
    hint_state jsonb NOT NULL DEFAULT '{}'::jsonb,
    completed_count integer NOT NULL DEFAULT 0,
    correct_count integer NOT NULL DEFAULT 0,
    coverage_limitations jsonb NOT NULL DEFAULT '[]'::jsonb,
    started_at timestamptz NOT NULL DEFAULT now(),
    completed_at timestamptz
  )`,
  `CREATE INDEX IF NOT EXISTS wl_sessions_profile_day_mode ON wl_sessions (profile_id, day, mode)`,
  `CREATE TABLE IF NOT EXISTS wl_attempts (
    id uuid PRIMARY KEY,
    idempotency_key text NOT NULL UNIQUE,
    profile_id uuid NOT NULL,
    session_id uuid NOT NULL,
    sense_id text NOT NULL,
    exercise_id text NOT NULL,
    kind text NOT NULL,
    submitted_response text NOT NULL,
    correct boolean NOT NULL,
    hints_used integer NOT NULL DEFAULT 0,
    duration_ms integer NOT NULL DEFAULT 0,
    is_first_attempt boolean NOT NULL DEFAULT true,
    counted_independent boolean NOT NULL DEFAULT false,
    content_version text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS wl_attempts_profile_sense ON wl_attempts (profile_id, sense_id, created_at)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS wl_attempts_session_exercise ON wl_attempts (session_id, exercise_id)`,
  `CREATE TABLE IF NOT EXISTS wl_user_mastery (
    profile_id uuid NOT NULL,
    sense_id text NOT NULL,
    state text NOT NULL DEFAULT 'NEW',
    contextual_recognition_count integer NOT NULL DEFAULT 0,
    active_recall_count integer NOT NULL DEFAULT 0,
    unseen_transfer_count integer NOT NULL DEFAULT 0,
    independent_success_days jsonb NOT NULL DEFAULT '[]'::jsonb,
    seen_exercise_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
    consecutive_independent_successes integer NOT NULL DEFAULT 0,
    lapses integer NOT NULL DEFAULT 0,
    last_interval_days real NOT NULL DEFAULT 0,
    due_at timestamptz NOT NULL DEFAULT now(),
    last_reviewed_at timestamptz,
    unresolved_mistake boolean NOT NULL DEFAULT false,
    last_missed_exercise_id text,
    unseen_pool_exhausted boolean NOT NULL DEFAULT false,
    updated_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (profile_id, sense_id)
  )`,
  `CREATE INDEX IF NOT EXISTS wl_user_mastery_due ON wl_user_mastery (profile_id, due_at)`,
  `CREATE TABLE IF NOT EXISTS wl_generation_runs (
    id text PRIMARY KEY,
    mode text NOT NULL,
    status text NOT NULL,
    writer_model text NOT NULL,
    judge_model text NOT NULL,
    prompt_versions jsonb NOT NULL,
    target_count integer NOT NULL,
    accepted_count integer NOT NULL DEFAULT 0,
    rejected_count integer NOT NULL DEFAULT 0,
    repaired_count integer NOT NULL DEFAULT 0,
    token_usage jsonb NOT NULL,
    estimated_cost_usd real,
    provider_billed_cost_usd real,
    budget_cap_usd real NOT NULL,
    latency_ms integer NOT NULL DEFAULT 0,
    rejection_reasons jsonb NOT NULL DEFAULT '{}'::jsonb,
    started_at timestamptz NOT NULL DEFAULT now(),
    completed_at timestamptz
  )`,
];

let wordLabReadyPromise: Promise<void> | null = null;

/** Hosted Postgres must already have the WordLab migration. Runtime DDL is local PGlite only. */
export function wordLabUsesHostedPostgres(env: Record<string, string | undefined> = process.env): boolean {
  const url = env.DATABASE_URL ?? env.POSTGRES_URL ?? "";
  return url.startsWith("postgres://") || url.startsWith("postgresql://");
}

function localDatabaseHost(env: Record<string, string | undefined>): boolean {
  const url = env.DATABASE_URL ?? env.POSTGRES_URL ?? "";
  try {
    const host = new URL(url).hostname;
    return host === "127.0.0.1" || host === "localhost";
  } catch {
    return false;
  }
}

/** Local isolated browser runs may practice staging packs. A remote host cannot. */
export function wordLabStagingSessionsEnabled(env: Record<string, string | undefined> = process.env): boolean {
  return env.WORDLAB_STAGING_SESSIONS === "1" && localDatabaseHost(env);
}

let isolatedApprovalCache: readonly WordLabPublicApproval[] | null = null;

/**
 * Production stays on the empty constant. The isolated localhost server may bind the
 * draft tuples only when WORDLAB_ISOLATED_PUBLIC=1 and the database host is local.
 */
export function activePublicApprovals(env: Record<string, string | undefined> = process.env): readonly WordLabPublicApproval[] {
  if (WORDLAB_PUBLIC_APPROVALS.length > 0) return WORDLAB_PUBLIC_APPROVALS;
  if (env.WORDLAB_ISOLATED_PUBLIC !== "1" || !localDatabaseHost(env)) return [];
  if (isolatedApprovalCache) return isolatedApprovalCache;
  const draft = JSON.parse(readFileSync("docs/wordlab/public-approvals.draft.json", "utf8")) as {
    approvals?: WordLabPublicApproval[];
  };
  isolatedApprovalCache = draft.approvals ?? [];
  return isolatedApprovalCache;
}

function approvalMatches(input: { senseId: string; contentVersion: string; contentHash: string }): boolean {
  return activePublicApprovals().some(
    (row) => row.senseId === input.senseId && row.contentVersion === input.contentVersion && row.contentHash === input.contentHash,
  );
}

function catalogRows(result: unknown): Record<string, unknown>[] {
  const value: unknown = result;
  const raw = Array.isArray(value)
    ? value
    : value !== null && typeof value === "object" && "rows" in value
      ? (value as { rows: unknown }).rows
      : [];
  if (!Array.isArray(raw)) return [];
  return raw.filter((row): row is Record<string, unknown> => row !== null && typeof row === "object" && !Array.isArray(row));
}

function asPolicies(value: unknown): HostedPolicy[] {
  const list = typeof value === "string" ? JSON.parse(value) : value;
  if (!Array.isArray(list)) return [];
  return list.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    const roles = Array.isArray(row.roles) ? row.roles.filter((role): role is string => typeof role === "string") : [];
    return [{
      name: String(row.name ?? ""),
      cmd: String(row.cmd ?? ""),
      roles,
      qual: row.qual == null ? null : String(row.qual),
    }];
  });
}

function asGrants(value: unknown): HostedGrant[] {
  const list = typeof value === "string" ? JSON.parse(value) : value;
  if (!Array.isArray(list)) return [];
  return list.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    return [{ grantee: String(row.grantee ?? ""), privilege: String(row.privilege ?? "") }];
  });
}

/** Catalog probe used by hosted bootstrap. RLS alone is not enough: policies, grants, and the attempt unique index are required. */
export async function readHostedWordLabSecurity(db: { execute: (query: ReturnType<typeof sql.raw>) => Promise<unknown> }): Promise<{
  tables: HostedTableSecurity[];
  hasSessionExerciseUniqueIndex: boolean;
}> {
  const probe = await db.execute(sql.raw(`
    select c.relname as relname,
           c.relrowsecurity as rls,
           coalesce((
             select json_agg(json_build_object(
               'name', p.polname,
               'cmd', p.polcmd,
               'roles', coalesce((select json_agg(r.rolname) from pg_roles r where r.oid = any (p.polroles)), '[]'::json),
               'qual', pg_get_expr(p.polqual, p.polrelid)
             ))
             from pg_policy p
             where p.polrelid = c.oid
           ), '[]'::json) as policies,
           coalesce((
             select json_agg(json_build_object('grantee', g.grantee, 'privilege', g.privilege_type))
             from information_schema.role_table_grants g
             where g.table_schema = 'public' and g.table_name = c.relname
               and lower(g.grantee) in ('anon', 'authenticated', 'public')
           ), '[]'::json) as grants
    from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind = 'r' and c.relname like 'wl\\_%'
  `));
  const indexProbe = await db.execute(sql.raw(`
    select 1 as ok
    from pg_indexes
    where schemaname = 'public'
      and indexname = 'wl_attempts_session_exercise'
      and indexdef ilike 'create unique index%'
  `));
  const tables = catalogRows(probe).map((row) => ({
    name: String(row.relname ?? ""),
    rls: row.rls === true || row.rls === "t" || row.rls === "true",
    policies: asPolicies(row.policies),
    grants: asGrants(row.grants),
  }));
  return { tables, hasSessionExerciseUniqueIndex: catalogRows(indexProbe).length > 0 };
}

export async function ensureWordLabReady(): Promise<void> {
  if (!wordLabReadyPromise) {
    wordLabReadyPromise = (async () => {
      const db = await getDb();
      if (wordLabUsesHostedPostgres()) {
        const security = await readHostedWordLabSecurity(db);
        const errors = hostedWordLabSecurityErrors(security.tables, security.hasSessionExerciseUniqueIndex);
        if (errors.length > 0) {
          throw new Error(
            `WordLab schema migration is not applied on this hosted database. Refusing to create tables at runtime. ${errors.join("; ")}`,
          );
        }
        return;
      }
      for (const stmt of WORDLAB_DDL) {
        await db.execute(sql.raw(stmt));
      }
      // Seed starter packs into editorial staging only. Never auto-publish.
      for (const pack of STARTER_VERIFIED_WORDPACKS) {
        const check = validateWordPack(pack);
        if (!check.ok) {
          throw new Error(`Starter WordPack ${pack.senseId} failed validation: ${check.issues.map((i) => i.message).join("; ")}`);
        }
        const existing = await db.select().from(wlSenses).where(eq(wlSenses.id, pack.senseId)).limit(1);
        if (existing.length === 0) {
          await upsertWordPackToDb(pack, {
            status: "staging",
            priorityScore: 80,
            reviewEvidence: { verifiedStarter: true, awaitingEditorial: true, blindAgreement: 1 },
            editorialNotes: "Starter seed. Awaiting human editorial publish.",
          });
        } else if (existing[0].status === "published" && !existing[0].reviewedBy) {
          await db
            .update(wlSenses)
            .set({
              status: "staging",
              editorialNotes: "Reverted auto-publish; awaiting human editorial review.",
              updatedAt: new Date(),
            })
            .where(eq(wlSenses.id, pack.senseId));
        }
      }
    })().catch((err) => {
      wordLabReadyPromise = null;
      throw err;
    });
  }
  return wordLabReadyPromise;
}

export async function upsertWordPackToDb(
  pack: WordPack,
  options: {
    status: "staging" | "published" | "rejected";
    priorityScore?: number;
    reviewEvidence?: unknown;
    runId?: string;
    editorialNotes?: string;
  },
): Promise<void> {
  const db = await getDb();
  const lexemeId = `lex-${pack.lemma.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  await db
    .insert(wlLexemes)
    .values({
      id: lexemeId,
      lemma: pack.lemma.toLowerCase(),
      canonicalForm: pack.lemma.toLowerCase(),
      category: pack.pos === "mwe" ? "multi_word_expression" : "single_word",
      sourceIds: pack.provenance.sourceIds,
      sourcePages: pack.provenance.sourcePages,
      osymEvidenceHits: pack.provenance.osymEvidenceHits,
      priorityScore: options.priorityScore ?? 65,
    })
    .onConflictDoNothing();

  await db
    .insert(wlSenses)
    .values({
      id: pack.senseId,
      lexemeId,
      lemma: pack.lemma,
      pos: pack.pos,
      senseKey: pack.senseKey,
      definitionEn: pack.definitionEn,
      definitionTr: pack.definitionTr,
      polarity: pack.polarity,
      contentVersion: pack.contentVersion,
      schemaVersion: pack.schemaVersion,
      status: options.status,
      priorityScore: options.priorityScore ?? 65,
      pack,
      reviewEvidence: options.reviewEvidence ?? null,
      editorialNotes: options.editorialNotes ?? null,
      runId: options.runId ?? pack.provenance.runId,
    })
    .onConflictDoUpdate({
      target: wlSenses.id,
      set: {
        definitionEn: pack.definitionEn,
        definitionTr: pack.definitionTr,
        polarity: pack.polarity,
        contentVersion: pack.contentVersion,
        status: options.status,
        pack,
        reviewEvidence: options.reviewEvidence ?? null,
        editorialNotes: options.editorialNotes ?? null,
        runId: options.runId ?? pack.provenance.runId,
        updatedAt: new Date(),
      },
    });

  // Upsert normalized exercise rows (4 contexts + 1 active recall + 2 micro-reinforcements)
  for (const ctx of pack.contexts) {
    await db
      .insert(wlExercises)
      .values({
        id: ctx.exerciseId,
        senseId: pack.senseId,
        kind: ctx.kind,
        domain: ctx.domain,
        contentVersion: pack.contentVersion,
        payload: ctx,
      })
      .onConflictDoUpdate({
        target: wlExercises.id,
        set: { payload: ctx, domain: ctx.domain, contentVersion: pack.contentVersion },
      });
  }

  await db
    .insert(wlExercises)
    .values({
      id: pack.activeRecall.exerciseId,
      senseId: pack.senseId,
      kind: "active_recall",
      domain: "academic",
      contentVersion: pack.contentVersion,
      payload: pack.activeRecall,
    })
    .onConflictDoUpdate({
      target: wlExercises.id,
      set: { payload: pack.activeRecall, contentVersion: pack.contentVersion },
    });

  for (const micro of pack.microReinforcements) {
    await db
      .insert(wlExercises)
      .values({
        id: micro.exerciseId,
        senseId: pack.senseId,
        kind: "micro_reinforcement",
        domain: micro.kind,
        contentVersion: pack.contentVersion,
        payload: micro,
      })
      .onConflictDoUpdate({
        target: wlExercises.id,
        set: { payload: micro, contentVersion: pack.contentVersion },
      });
  }
}

/**
 * Sanitized client-facing exercise payload.
 * Security invariant: NEVER contains `correctOptionId`, `distractorNoteTr`, `fitExplanationTr`,
 * `acceptedVariants`, `definitionEn`, `definitionTr`, or unrevealed hints!
 */
export type ClientExercise = {
  position: number;
  exerciseId: string;
  senseId: string;
  kind: "context_hunt" | "word_detective" | "transfer" | "active_recall";
  bucket: PlannedSessionSlot["bucket"];
  isUnseenContext: boolean;
  domain: string;
  sentence: string;
  highlightedSpan?: string;
  meaningCueTr?: string;
  options?: { id: string; text: string }[];
  maxHints: number;
  revealedHints: {
    level: number;
    textTr: string;
    eliminatedOptionId?: string;
  }[];
  revealedSignals: ResolvedSignalSpan[];
  alreadyAnswered: boolean;
  coverageNote?: string;
};

export type ClientFeedbackCard = {
  exerciseId: string;
  senseId: string;
  correct: boolean;
  countedIndependent: boolean;
  hintsUsed: number;
  correctOptionId?: string;
  acceptedVariants?: string[];
  lemma: string;
  pos: string;
  senseKey: string;
  polarity: string;
  definitionEn: string;
  definitionTr: string;
  fitExplanationTr: string;
  resolvedSignals: ResolvedSignalSpan[];
  collocations: WordPack["collocations"];
  distractorNotes: { optionId: string; text: string; noteTr: string; isCorrect: boolean }[];
  masteryState?: MasteryState;
  nextDueAt?: string;
  intervalDays?: number;
  microReinforcement?: {
    exerciseId: string;
    kind: MicroReinforcement["kind"];
    promptTr: string;
    options: { id: string; text: string }[];
  };
};

export function sanitizeExerciseForClient(
  slot: PlannedSessionSlot,
  exerciseRow: { id: string; kind: string; domain: string | null; payload: unknown },
  revealedHintLevel: number,
  alreadyAnswered: boolean,
  shuffleSeed?: string,
): ClientExercise {
  if (exerciseRow.kind === "active_recall") {
    const ar = exerciseRow.payload as ActiveRecallSpec;
    const spanRes = resolveSignalSpans(ar.promptSentence, ar.signals);
    const revealedHints =
      revealedHintLevel >= 1
        ? [{ level: 1 as const, textTr: `Harf ipucu: ${ar.letterHint}` }]
        : [];
    return {
      position: slot.position,
      exerciseId: ar.exerciseId,
      senseId: slot.senseId,
      kind: "active_recall",
      bucket: slot.bucket,
      isUnseenContext: slot.isUnseenContext,
      domain: exerciseRow.domain ?? "academic",
      sentence: ar.promptSentence,
      meaningCueTr: ar.meaningCueTr,
      maxHints: 1,
      revealedHints,
      revealedSignals: revealedHintLevel >= 1 ? spanRes.resolved : [],
      alreadyAnswered,
      ...(slot.coverageNote ? { coverageNote: slot.coverageNote } : {}),
    };
  }

  const ctx = exerciseRow.payload as ContextExercise;
  const spanRes = resolveSignalSpans(ctx.sentence, ctx.signals);
  const revealedHints = ctx.hints
    .filter((h) => h.level <= revealedHintLevel)
    .map((h) => ({
      level: h.level,
      textTr: h.textTr,
      ...(h.eliminatedOptionId ? { eliminatedOptionId: h.eliminatedOptionId } : {}),
    }));
  const revealedSignals = spanRes.resolved.filter((s) => s.hintLevel <= revealedHintLevel);

  return {
    position: slot.position,
    exerciseId: ctx.exerciseId,
    senseId: slot.senseId,
    kind: ctx.kind,
    bucket: slot.bucket,
    isUnseenContext: slot.isUnseenContext,
    domain: ctx.domain,
    sentence: ctx.sentence,
    ...(ctx.kind === "word_detective"
      ? { highlightedSpan: ctx.highlightedSpan ?? ctx.targetSurfaceForm }
      : ctx.highlightedSpan
        ? { highlightedSpan: ctx.highlightedSpan }
        : {}),
    options: (() => {
      const mapped = ctx.options.map((o) => ({ id: o.id, text: o.text }));
      return shuffleSeed ? shuffleOptionsBySeed(mapped, shuffleSeed) : mapped;
    })(),
    maxHints: 3,
    revealedHints,
    revealedSignals,
    alreadyAnswered,
    ...(slot.coverageNote ? { coverageNote: slot.coverageNote } : {}),
  };
}

function rowToMastery(row: typeof wlUserMastery.$inferSelect): UserSenseMastery {
  return {
    senseId: row.senseId,
    state: row.state as MasteryState,
    contextualRecognitionCount: row.contextualRecognitionCount,
    activeRecallCount: row.activeRecallCount,
    unseenTransferCount: row.unseenTransferCount,
    independentSuccessDays: (row.independentSuccessDays as string[]) ?? [],
    seenExerciseIds: (row.seenExerciseIds as string[]) ?? [],
    consecutiveIndependentSuccesses: row.consecutiveIndependentSuccesses,
    lapses: row.lapses,
    lastIntervalDays: row.lastIntervalDays,
    dueAt: row.dueAt.toISOString(),
    lastReviewedAt: row.lastReviewedAt ? row.lastReviewedAt.toISOString() : null,
    unresolvedMistake: row.unresolvedMistake,
    lastMissedExerciseId: row.lastMissedExerciseId ?? null,
    unseenPoolExhausted: row.unseenPoolExhausted,
  };
}

function isPubliclyApprovedSense(row: {
  status: string;
  reviewedBy: string | null;
  contentVersion: string;
  pack: unknown;
}): boolean {
  if (row.status !== "published" || !row.reviewedBy) return false;
  const pack = row.pack as WordPack | null;
  if (!pack) return false;
  if (pack.contentVersion !== row.contentVersion) return false;
  return approvalMatches({
    senseId: pack.senseId,
    contentVersion: pack.contentVersion,
    contentHash: hashWordPack(pack),
  });
}

async function loadApprovedPublicSense(senseId: string) {
  if (activePublicApprovals().length === 0) return null;
  const db = await getDb();
  const senseRows = await db
    .select()
    .from(wlSenses)
    .where(and(eq(wlSenses.id, senseId), eq(wlSenses.status, "published"), isNotNull(wlSenses.reviewedBy)))
    .limit(1);
  const row = senseRows[0];
  if (!row || !isPubliclyApprovedSense(row)) return null;
  return row;
}

/** Public anonymous practice. Serves only editorially published packs bound by senseId + version + content hash. */
export async function getPublicPracticeItems(): Promise<ClientExercise[]> {
  if (activePublicApprovals().length === 0) return [];
  await ensureWordLabReady();
  const db = await getDb();
  const rows = await db
    .select()
    .from(wlSenses)
    .where(and(eq(wlSenses.status, "published"), isNotNull(wlSenses.reviewedBy), not(like(wlSenses.id, "wl-starter-%"))))
    .orderBy(desc(wlSenses.priorityScore));
  const approved = rows.filter(isPubliclyApprovedSense).slice(0, 3);
  return approved.map((row, index) => {
    const pack = row.pack as WordPack;
    const ctx = pack.contexts[0];
    const slot: PlannedSessionSlot = {
      position: index,
      senseId: pack.senseId,
      exerciseId: ctx.exerciseId,
      kind: ctx.kind,
      bucket: "new",
      isUnseenContext: true,
    };
    return sanitizeExerciseForClient(
      slot,
      { id: ctx.exerciseId, kind: ctx.kind, domain: ctx.domain, payload: ctx },
      0,
      false,
      optionShuffleSeed(`public:${toStudyDay(new Date())}`, ctx.exerciseId),
    );
  });
}

export async function revealPublicHint(exerciseId: string, level: 1 | 2 | 3) {
  if (activePublicApprovals().length === 0) return null;
  await ensureWordLabReady();
  const db = await getDb();
  const rows = await db.select().from(wlExercises).where(eq(wlExercises.id, exerciseId)).limit(1);
  if (!rows[0]) return null;
  const sense = await loadApprovedPublicSense(rows[0].senseId);
  if (!sense) return null;
  return revealFromContext(rows[0].payload as ContextExercise, level);
}

function revealFromContext(ctx: ContextExercise, level: 1 | 2 | 3) {
  const spanRes = resolveSignalSpans(ctx.sentence, ctx.signals);
  return {
    revealedHints: ctx.hints
      .filter((h) => h.level <= level)
      .map((h) => ({ level: h.level, textTr: h.textTr, ...(h.eliminatedOptionId ? { eliminatedOptionId: h.eliminatedOptionId } : {}) })),
    revealedSignals: spanRes.resolved.filter((s) => s.hintLevel <= level),
  };
}

export async function gradePublicPractice(exerciseId: string, submittedOptionId: string, hintsUsed: number): Promise<ClientFeedbackCard | null> {
  if (activePublicApprovals().length === 0) return null;
  await ensureWordLabReady();
  const db = await getDb();
  const rows = await db.select().from(wlExercises).where(eq(wlExercises.id, exerciseId)).limit(1);
  if (!rows[0]) return null;
  const sense = await loadApprovedPublicSense(rows[0].senseId);
  if (!sense) return null;
  const pack = sense.pack as WordPack;
  const ctx = rows[0].payload as ContextExercise;
  const correct = submittedOptionId === ctx.correctOptionId;
  const spanRes = resolveSignalSpans(ctx.sentence, ctx.signals);

  return {
    exerciseId: ctx.exerciseId,
    senseId: pack.senseId,
    correct,
    countedIndependent: false,
    hintsUsed: Math.max(0, Math.min(3, hintsUsed)),
    correctOptionId: ctx.correctOptionId,
    lemma: pack.lemma,
    pos: pack.pos,
    senseKey: pack.senseKey,
    polarity: pack.polarity,
    definitionEn: pack.definitionEn,
    definitionTr: pack.definitionTr,
    fitExplanationTr: ctx.fitExplanationTr,
    resolvedSignals: spanRes.resolved,
    collocations: pack.collocations,
    distractorNotes: ctx.options.map((o) => ({
      optionId: o.id,
      text: o.text,
      noteTr: o.distractorNoteTr,
      isCorrect: o.id === ctx.correctOptionId,
    })),
    microReinforcement: {
      exerciseId: pack.microReinforcements[0].exerciseId,
      kind: pack.microReinforcements[0].kind,
      promptTr: pack.microReinforcements[0].promptTr,
      options: clientMicroOptions(pack.microReinforcements[0], `public:${toStudyDay(new Date())}`),
    },
  };
}

export async function getWordLabDashboard(profileId: string, now: Date = new Date()) {
  await ensureWordLabReady();
  const db = await getDb();
  const today = toStudyDay(now);

  const [publishedSenses, masteryRows, todaySessions, todayRevengeSessions, recentAttempts] = await Promise.all([
    db.select({ id: wlSenses.id }).from(wlSenses).where(eq(wlSenses.status, "published")),
    db.select().from(wlUserMastery).where(eq(wlUserMastery.profileId, profileId)),
    db
      .select()
      .from(wlSessions)
      .where(and(eq(wlSessions.profileId, profileId), eq(wlSessions.day, today), eq(wlSessions.mode, "daily")))
      .orderBy(desc(wlSessions.startedAt))
      .limit(1),
    db
      .select()
      .from(wlSessions)
      .where(and(eq(wlSessions.profileId, profileId), eq(wlSessions.day, today), eq(wlSessions.mode, "revenge")))
      .orderBy(desc(wlSessions.startedAt))
      .limit(1),
    db
      .select({
        id: wlAttempts.id,
        correct: wlAttempts.correct,
        countedIndependent: wlAttempts.countedIndependent,
        createdAt: wlAttempts.createdAt,
      })
      .from(wlAttempts)
      .where(eq(wlAttempts.profileId, profileId))
      .orderBy(desc(wlAttempts.createdAt))
      .limit(50),
  ]);

  const counts: Record<MasteryState, number> = {
    NEW: 0,
    DISCOVERED: 0,
    LEARNING: 0,
    RETAINED: 0,
    MASTERED: 0,
  };

  let dueReviewsCount = 0;
  let unresolvedMistakesCount = 0;
  const publishedIds = new Set(publishedSenses.map((sense) => sense.id));
  const frozenPublished = publishedSenses.filter((sense) => !sense.id.startsWith("wl-starter-"));
  const activeSenseIds = new Set((frozenPublished.length > 0 ? frozenPublished : publishedSenses).map((sense) => sense.id));

  for (const row of masteryRows) {
    const state = row.state as MasteryState;
    if (state in counts) counts[state] += 1;
    if (row.dueAt.getTime() <= now.getTime() && state !== "NEW") dueReviewsCount += 1;
    if (row.unresolvedMistake && activeSenseIds.has(row.senseId) && publishedIds.has(row.senseId)) {
      unresolvedMistakesCount += 1;
    }
  }

  const touchedSenses = masteryRows.filter((m) => m.state !== "NEW").length;
  counts.NEW = Math.max(0, publishedSenses.length - touchedSenses);

  const activeSession = todaySessions[0] ?? null;
  const totalSlots = activeSession ? (activeSession.slots as PlannedSessionSlot[]).length : 0;
  const latestRevenge = todayRevengeSessions[0] ?? null;
  const revengeSlots = latestRevenge ? (latestRevenge.slots as PlannedSessionSlot[]).length : 0;

  return {
    publishedSenseCount: publishedSenses.length,
    masteryCounts: counts,
    dueReviewsCount,
    unresolvedMistakesCount,
    totalAttempts: recentAttempts.length,
    todaySession: activeSession
      ? {
          id: activeSession.id,
          status: activeSession.status,
          completedCount: activeSession.completedCount,
          correctCount: activeSession.correctCount,
          totalSlots,
        }
      : null,
    revengeSession:
      latestRevenge && latestRevenge.status === "active"
        ? {
            id: latestRevenge.id,
            status: latestRevenge.status,
            completedCount: latestRevenge.completedCount,
            correctCount: latestRevenge.correctCount,
            totalSlots: revengeSlots,
          }
        : null,
  };
}

type WordLabDb = Awaited<ReturnType<typeof getDb>>;

async function loadWordLabPlanningContext(db: WordLabDb, profileId: string) {
  const sessionStatuses = wordLabStagingSessionsEnabled() ? ["published", "staging"] : ["published"];
  const publishedSenses = await db
    .select({ id: wlSenses.id, priorityScore: wlSenses.priorityScore })
    .from(wlSenses)
    .where(inArray(wlSenses.status, sessionStatuses));

  const frozenSenses = publishedSenses.filter((sense) => !sense.id.startsWith("wl-starter-"));
  const activeSenses = frozenSenses.length > 0 ? frozenSenses : publishedSenses;
  const senseIds = activeSenses.map((s) => s.id);
  const priorityBySense = new Map(publishedSenses.map((s) => [s.id, s.priorityScore]));

  const exerciseRows =
    senseIds.length > 0
      ? await db
          .select({ id: wlExercises.id, senseId: wlExercises.senseId, kind: wlExercises.kind })
          .from(wlExercises)
          .where(inArray(wlExercises.senseId, senseIds))
      : [];

  const pool: SessionExerciseCandidate[] = exerciseRows
    .filter((e) => e.kind !== "micro_reinforcement")
    .map((e) => ({
      senseId: e.senseId,
      exerciseId: e.id,
      kind: e.kind as SessionExerciseCandidate["kind"],
      priorityScore: priorityBySense.get(e.senseId) ?? 50,
    }));

  const masteryRows = await db.select().from(wlUserMastery).where(eq(wlUserMastery.profileId, profileId));
  const masteryBySense = new Map(masteryRows.map((row) => [row.senseId, rowToMastery(row)]));
  return { pool, masteryBySense };
}

async function insertPlannedWordLabSession(
  db: WordLabDb,
  input: {
    profileId: string;
    mode: "daily" | "revenge";
    day: string;
    now: Date;
    planned: ReturnType<typeof buildDailySession>;
  },
) {
  const id = randomUUID();
  await db.insert(wlSessions).values({
    id,
    profileId: input.profileId,
    mode: input.mode,
    day: input.day,
    status: input.planned.slots.length === 0 ? "completed" : "active",
    slots: input.planned.slots,
    hintState: {},
    completedCount: 0,
    correctCount: 0,
    coverageLimitations: input.planned.coverageLimitations,
    completedAt: input.planned.slots.length === 0 ? input.now : null,
  });
  const inserted = await db.select().from(wlSessions).where(eq(wlSessions.id, id)).limit(1);
  return inserted[0]!;
}

async function expandActiveRevengeSession(
  db: WordLabDb,
  session: typeof wlSessions.$inferSelect,
  profileId: string,
) {
  const { pool, masteryBySense } = await loadWordLabPlanningContext(db, profileId);
  const planned = buildRevengeSession({ pool, masteryBySense });
  const currentSlots = session.slots as PlannedSessionSlot[];
  const presentSenses = new Set(currentSlots.map((slot) => slot.senseId));
  const presentExercises = new Set(currentSlots.map((slot) => slot.exerciseId));
  const appended = planned.slots.filter(
    (slot) => !presentSenses.has(slot.senseId) && !presentExercises.has(slot.exerciseId),
  );
  if (appended.length === 0) return session;

  const slots = [
    ...currentSlots,
    ...appended.map((slot, index) => ({ ...slot, position: currentSlots.length + index })),
  ];
  const coverageLimitations = [
    ...((session.coverageLimitations as string[]) ?? []),
    ...planned.coverageLimitations.filter((note) => !((session.coverageLimitations as string[]) ?? []).includes(note)),
  ];
  await db
    .update(wlSessions)
    .set({ slots, coverageLimitations })
    .where(eq(wlSessions.id, session.id));
  const updated = await db.select().from(wlSessions).where(eq(wlSessions.id, session.id)).limit(1);
  return updated[0] ?? session;
}

export async function startOrResumeWordLabSession(
  profileId: string,
  mode: "daily" | "revenge",
  now: Date = new Date(),
) {
  await ensureWordLabReady();
  const db = await getDb();
  const today = toStudyDay(now);

  const existing = await db
    .select()
    .from(wlSessions)
    .where(and(eq(wlSessions.profileId, profileId), eq(wlSessions.day, today), eq(wlSessions.mode, mode)))
    .orderBy(desc(wlSessions.startedAt))
    .limit(1);

  let session = existing[0] ?? null;

  if (mode === "revenge" && session?.status === "active") {
    session = await expandActiveRevengeSession(db, session, profileId);
  }

  let revengeNeedsNewRound = false;
  if (mode === "revenge" && session?.status === "completed") {
    const planning = await loadWordLabPlanningContext(db, profileId);
    revengeNeedsNewRound = buildRevengeSession(planning).slots.length > 0;
  }

  if (!session || revengeNeedsNewRound) {
    const { pool, masteryBySense } = await loadWordLabPlanningContext(db, profileId);
    const planned =
      mode === "revenge"
        ? buildRevengeSession({ pool, masteryBySense })
        : buildDailySession({ now, pool, masteryBySense, targetSize: 7 });

    if (!(mode === "revenge" && planned.slots.length === 0 && session?.status === "completed")) {
      session = await insertPlannedWordLabSession(db, {
        profileId,
        mode,
        day: today,
        now,
        planned,
      });
    }
  }

  if (!session) {
    throw new Error("WordLab session could not be started.");
  }

  const slots = session.slots as PlannedSessionSlot[];
  const exerciseIds = slots.map((s) => s.exerciseId);
  const [exercises, attempts] = await Promise.all([
    exerciseIds.length > 0
      ? db.select().from(wlExercises).where(inArray(wlExercises.id, exerciseIds))
      : Promise.resolve([]),
    db
      .select({
        exerciseId: wlAttempts.exerciseId,
        kind: wlAttempts.kind,
        correct: wlAttempts.correct,
        countedIndependent: wlAttempts.countedIndependent,
      })
      .from(wlAttempts)
      .where(eq(wlAttempts.sessionId, session.id)),
  ]);

  const byId = new Map(exercises.map((e) => [e.id, e]));
  const answeredSet = new Set(
    attempts.filter((a) => a.kind !== "micro_reinforcement").map((a) => a.exerciseId),
  );
  const hintState = (session.hintState as Record<string, number>) ?? {};

  const clientExercises: ClientExercise[] = [];
  for (const slot of slots) {
    const ex = byId.get(slot.exerciseId);
    if (!ex) continue;
    clientExercises.push(
      sanitizeExerciseForClient(
        slot,
        ex,
        hintState[slot.exerciseId] ?? 0,
        answeredSet.has(slot.exerciseId),
        optionShuffleSeed(session.id, slot.exerciseId),
      ),
    );
  }

  const summary = sessionSummaryCounts(attempts);

  return {
    sessionId: session.id,
    mode: session.mode as "daily" | "revenge",
    day: session.day,
    status: session.status as "active" | "completed",
    completedCount: session.completedCount,
    correctCount: session.correctCount,
    independentCorrectCount: summary.independentCorrectCount,
    assistedCorrectCount: summary.assistedCorrectCount,
    coverageLimitations: (session.coverageLimitations as string[]) ?? [],
    exercises: clientExercises,
  };
}

/** Session summary counts derived from persisted attempts. Micro-reinforcement never contributes. */
export function sessionSummaryCounts(
  attempts: Array<{ kind: string; correct: boolean; countedIndependent: boolean }>,
): { independentCorrectCount: number; assistedCorrectCount: number } {
  let independentCorrectCount = 0;
  let assistedCorrectCount = 0;
  for (const attempt of attempts) {
    if (attempt.kind === "micro_reinforcement") continue;
    if (attempt.countedIndependent) independentCorrectCount += 1;
    else if (attempt.correct) assistedCorrectCount += 1;
  }
  return { independentCorrectCount, assistedCorrectCount };
}

export async function revealSessionHint(
  profileId: string,
  sessionId: string,
  exerciseId: string,
  requestedLevel: 1 | 2 | 3,
) {
  await ensureWordLabReady();
  const db = await getDb();
  const rows = await db
    .select()
    .from(wlSessions)
    .where(and(eq(wlSessions.id, sessionId), eq(wlSessions.profileId, profileId)))
    .limit(1);
  if (!rows[0]) return { error: "Oturum bulunamadı." as const };

  const session = rows[0];
  const slots = session.slots as PlannedSessionSlot[];
  if (!slots.some((s) => s.exerciseId === exerciseId)) {
    return { error: "Alıştırma bu oturuma ait değil." as const };
  }

  const exRows = await db.select().from(wlExercises).where(eq(wlExercises.id, exerciseId)).limit(1);
  if (!exRows[0]) return { error: "Alıştırma bulunamadı." as const };

  const prevState = (session.hintState as Record<string, number>) ?? {};
  const maxAllowed = exRows[0].kind === "active_recall" ? 1 : 3;
  const nextLevel = Math.max(prevState[exerciseId] ?? 0, Math.min(maxAllowed, requestedLevel));
  const nextHintState = { ...prevState, [exerciseId]: nextLevel };

  await db.update(wlSessions).set({ hintState: nextHintState }).where(eq(wlSessions.id, sessionId));

  const slot = slots.find((s) => s.exerciseId === exerciseId)!;
  const sanitized = sanitizeExerciseForClient(slot, exRows[0], nextLevel, false);

  return {
    hintsUsed: nextLevel,
    revealedHints: sanitized.revealedHints,
    revealedSignals: sanitized.revealedSignals,
  };
}

export async function submitSessionAnswer(input: {
  profileId: string;
  sessionId: string;
  exerciseId: string;
  submittedResponse: string;
  durationMs: number;
  idempotencyKey: string;
  now?: Date;
}): Promise<{ error?: string; feedback?: ClientFeedbackCard; duplicate?: boolean; sessionCompleted?: boolean }> {
  await ensureWordLabReady();
  const db = await getDb();
  const now = input.now ?? new Date();

  const sessionRows = await db
    .select()
    .from(wlSessions)
    .where(and(eq(wlSessions.id, input.sessionId), eq(wlSessions.profileId, input.profileId)))
    .limit(1);
  if (!sessionRows[0]) return { error: "Oturum bulunamadı." };
  const session = sessionRows[0];

  const exRows = await db.select().from(wlExercises).where(eq(wlExercises.id, input.exerciseId)).limit(1);
  if (!exRows[0]) return { error: "Alıştırma bulunamadı." };
  const exRow = exRows[0];

  const senseRows = await db.select().from(wlSenses).where(eq(wlSenses.id, exRow.senseId)).limit(1);
  if (!senseRows[0]) return { error: "Kelime anlamı bulunamadı." };
  const pack = senseRows[0].pack as WordPack;

  // Idempotency check: if already processed, return deterministic replay without mutating mastery or counts!
  const existingAttempt = await db
    .select()
    .from(wlAttempts)
    .where(and(eq(wlAttempts.idempotencyKey, input.idempotencyKey), eq(wlAttempts.profileId, input.profileId)))
    .limit(1);

  const slots = session.slots as PlannedSessionSlot[];
  const slot = slots.find((s) => s.exerciseId === input.exerciseId);
  const isMicro = exRow.kind === "micro_reinforcement";

  if (!slot && !isMicro) {
    return { error: "Alıştırma bu oturuma ait değil." };
  }

  if (existingAttempt[0]) {
    const prev = existingAttempt[0];
    const masteryRow = await db
      .select()
      .from(wlUserMastery)
      .where(and(eq(wlUserMastery.profileId, input.profileId), eq(wlUserMastery.senseId, pack.senseId)))
      .limit(1);
    return {
      duplicate: true,
      sessionCompleted: session.status === "completed",
      feedback: buildFeedbackPayload(
        pack,
        exRow,
        prev.correct,
        prev.countedIndependent,
        prev.hintsUsed,
        masteryRow[0] ? rowToMastery(masteryRow[0]) : undefined,
        undefined,
        session.id,
      ),
    };
  }

  // Server-authoritative hint count (never trusts client hint count)
  const hintState = (session.hintState as Record<string, number>) ?? {};
  const hintsUsed = isMicro ? 0 : (hintState[input.exerciseId] ?? 0);

  const priorSessionAttempts = await db
    .select()
    .from(wlAttempts)
    .where(and(eq(wlAttempts.sessionId, input.sessionId), eq(wlAttempts.exerciseId, input.exerciseId)))
    .limit(1);
  if (priorSessionAttempts[0]) {
    const prev = priorSessionAttempts[0];
    const masteryRow = await db
      .select()
      .from(wlUserMastery)
      .where(and(eq(wlUserMastery.profileId, input.profileId), eq(wlUserMastery.senseId, pack.senseId)))
      .limit(1);
    return {
      duplicate: true,
      sessionCompleted: session.status === "completed",
      feedback: buildFeedbackPayload(
        pack,
        exRow,
        prev.correct,
        prev.countedIndependent,
        prev.hintsUsed,
        masteryRow[0] ? rowToMastery(masteryRow[0]) : undefined,
        undefined,
        session.id,
      ),
    };
  }
  const isFirstAttempt = true;

  // Server-side deterministic grading
  let correct = false;
  if (exRow.kind === "active_recall") {
    const ar = exRow.payload as ActiveRecallSpec;
    correct = gradeActiveRecall(input.submittedResponse, ar.acceptedVariants);
  } else if (isMicro) {
    const micro = exRow.payload as MicroReinforcement;
    correct = input.submittedResponse === micro.correctOptionId;
  } else {
    const ctx = exRow.payload as ContextExercise;
    correct = input.submittedResponse === ctx.correctOptionId;
  }

  // Load current user mastery for this sense
  const masteryRows = await db
    .select()
    .from(wlUserMastery)
    .where(and(eq(wlUserMastery.profileId, input.profileId), eq(wlUserMastery.senseId, pack.senseId)))
    .limit(1);
  const currentMastery = masteryRows[0] ? rowToMastery(masteryRows[0]) : createInitialMastery(pack.senseId, now);

  const availableContextIds = pack.contexts.map((c) => c.exerciseId);
  // Public word_detective sentences, including those printed in the PDF, are recognition evidence only.
  const wasUnseenContext =
    exRow.kind === "transfer" && !currentMastery.seenExerciseIds.includes(input.exerciseId);

  const transition = applyAttemptTransition(currentMastery, {
    senseId: pack.senseId,
    exerciseId: input.exerciseId,
    kind: exRow.kind as ExerciseAttemptKind,
    correct,
    hintsUsed,
    isFirstAttempt,
    now,
    wasUnseenContext,
    availableContextIds,
  });

  let sessionCompleted = session.status === "completed";
  try {
    await db.transaction(async (tx) => {
  await tx.insert(wlAttempts).values({
    id: randomUUID(),
    idempotencyKey: input.idempotencyKey,
    profileId: input.profileId,
    sessionId: input.sessionId,
    senseId: pack.senseId,
    exerciseId: input.exerciseId,
    kind: exRow.kind,
    submittedResponse: input.submittedResponse.slice(0, 200),
    correct,
    hintsUsed,
    durationMs: Math.max(0, Math.min(600_000, Math.round(input.durationMs || 0))),
    isFirstAttempt,
    countedIndependent: transition.countedAsIndependentEvidence,
    contentVersion: pack.contentVersion || WORDLAB_CONTENT_VERSION,
  });

  await tx
    .insert(wlUserMastery)
    .values({
      profileId: input.profileId,
      senseId: pack.senseId,
      state: transition.next.state,
      contextualRecognitionCount: transition.next.contextualRecognitionCount,
      activeRecallCount: transition.next.activeRecallCount,
      unseenTransferCount: transition.next.unseenTransferCount,
      independentSuccessDays: transition.next.independentSuccessDays,
      seenExerciseIds: transition.next.seenExerciseIds,
      consecutiveIndependentSuccesses: transition.next.consecutiveIndependentSuccesses,
      lapses: transition.next.lapses,
      lastIntervalDays: transition.next.lastIntervalDays,
      dueAt: new Date(transition.next.dueAt),
      lastReviewedAt: transition.next.lastReviewedAt ? new Date(transition.next.lastReviewedAt) : null,
      unresolvedMistake: transition.next.unresolvedMistake,
      lastMissedExerciseId: transition.next.lastMissedExerciseId,
      unseenPoolExhausted: transition.next.unseenPoolExhausted,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: [wlUserMastery.profileId, wlUserMastery.senseId],
      set: {
        state: transition.next.state,
        contextualRecognitionCount: transition.next.contextualRecognitionCount,
        activeRecallCount: transition.next.activeRecallCount,
        unseenTransferCount: transition.next.unseenTransferCount,
        independentSuccessDays: transition.next.independentSuccessDays,
        seenExerciseIds: transition.next.seenExerciseIds,
        consecutiveIndependentSuccesses: transition.next.consecutiveIndependentSuccesses,
        lapses: transition.next.lapses,
        lastIntervalDays: transition.next.lastIntervalDays,
        dueAt: new Date(transition.next.dueAt),
        lastReviewedAt: transition.next.lastReviewedAt ? new Date(transition.next.lastReviewedAt) : null,
        unresolvedMistake: transition.next.unresolvedMistake,
        lastMissedExerciseId: transition.next.lastMissedExerciseId,
        unseenPoolExhausted: transition.next.unseenPoolExhausted,
        updatedAt: now,
      },
    });

  if (!isMicro && isFirstAttempt) {
    const nextCompleted = session.completedCount + 1;
    const nextCorrect = session.correctCount + (correct ? 1 : 0);
    sessionCompleted = nextCompleted >= slots.length;
    await tx
      .update(wlSessions)
      .set({
        completedCount: nextCompleted,
        correctCount: nextCorrect,
        status: sessionCompleted ? "completed" : "active",
        completedAt: sessionCompleted ? now : null,
      })
      .where(eq(wlSessions.id, input.sessionId));
  }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/duplicate key|unique constraint|wl_attempts_session_exercise|idempotency_key/i.test(message)) {
      const raced = await db
        .select()
        .from(wlAttempts)
        .where(and(eq(wlAttempts.sessionId, input.sessionId), eq(wlAttempts.exerciseId, input.exerciseId)))
        .limit(1);
      if (raced[0]) {
        return {
          duplicate: true,
          sessionCompleted: session.status === "completed",
          feedback: buildFeedbackPayload(pack, exRow, raced[0].correct, raced[0].countedIndependent, raced[0].hintsUsed, transition.next, undefined, session.id),
        };
      }
    }
    throw error;
  }

  return {
    duplicate: false,
    sessionCompleted,
    feedback: buildFeedbackPayload(
      pack,
      exRow,
      correct,
      transition.countedAsIndependentEvidence,
      hintsUsed,
      transition.next,
      transition.intervalDays,
      session.id,
    ),
  };
}

function clientMicroOptions(micro: MicroReinforcement, attemptId?: string) {
  const mapped = micro.options.map((o) => ({ id: o.id, text: o.text }));
  return attemptId ? shuffleOptionsBySeed(mapped, optionShuffleSeed(attemptId, micro.exerciseId)) : mapped;
}

function buildFeedbackPayload(
  pack: WordPack,
  exRow: { id: string; kind: string; payload: unknown },
  correct: boolean,
  countedIndependent: boolean,
  hintsUsed: number,
  mastery?: UserSenseMastery,
  intervalDays?: number,
  attemptId?: string,
): ClientFeedbackCard {
  if (exRow.kind === "micro_reinforcement") {
    const micro = exRow.payload as MicroReinforcement;
    return {
      exerciseId: micro.exerciseId,
      senseId: pack.senseId,
      correct,
      countedIndependent: false,
      hintsUsed: 0,
      correctOptionId: micro.correctOptionId,
      lemma: pack.lemma,
      pos: pack.pos,
      senseKey: pack.senseKey,
      polarity: pack.polarity,
      definitionEn: pack.definitionEn,
      definitionTr: pack.definitionTr,
      fitExplanationTr: micro.feedbackTr,
      resolvedSignals: [],
      collocations: pack.collocations,
      distractorNotes: [],
      ...(mastery ? { masteryState: mastery.state, nextDueAt: mastery.dueAt } : {}),
    };
  }

  if (exRow.kind === "active_recall") {
    const ar = exRow.payload as ActiveRecallSpec;
    const spanRes = resolveSignalSpans(ar.promptSentence, ar.signals);
    return {
      exerciseId: ar.exerciseId,
      senseId: pack.senseId,
      correct,
      countedIndependent,
      hintsUsed,
      acceptedVariants: ar.acceptedVariants,
      lemma: pack.lemma,
      pos: pack.pos,
      senseKey: pack.senseKey,
      polarity: pack.polarity,
      definitionEn: pack.definitionEn,
      definitionTr: pack.definitionTr,
      fitExplanationTr: ar.explanationTr,
      resolvedSignals: spanRes.resolved,
      collocations: pack.collocations,
      distractorNotes: [],
      ...(mastery ? { masteryState: mastery.state, nextDueAt: mastery.dueAt } : {}),
      ...(intervalDays !== undefined ? { intervalDays } : {}),
      microReinforcement: {
        exerciseId: pack.microReinforcements[0].exerciseId,
        kind: pack.microReinforcements[0].kind,
        promptTr: pack.microReinforcements[0].promptTr,
        options: clientMicroOptions(pack.microReinforcements[0], attemptId),
      },
    };
  }

  const ctx = exRow.payload as ContextExercise;
  const spanRes = resolveSignalSpans(ctx.sentence, ctx.signals);
  return {
    exerciseId: ctx.exerciseId,
    senseId: pack.senseId,
    correct,
    countedIndependent,
    hintsUsed,
    correctOptionId: ctx.correctOptionId,
    lemma: pack.lemma,
    pos: pack.pos,
    senseKey: pack.senseKey,
    polarity: pack.polarity,
    definitionEn: pack.definitionEn,
    definitionTr: pack.definitionTr,
    fitExplanationTr: ctx.fitExplanationTr,
    resolvedSignals: spanRes.resolved,
    collocations: pack.collocations,
    distractorNotes: ctx.options.map((o) => ({
      optionId: o.id,
      text: o.text,
      noteTr: o.distractorNoteTr,
      isCorrect: o.id === ctx.correctOptionId,
    })),
    ...(mastery ? { masteryState: mastery.state, nextDueAt: mastery.dueAt } : {}),
    ...(intervalDays !== undefined ? { intervalDays } : {}),
    microReinforcement: {
      exerciseId: pack.microReinforcements[0].exerciseId,
      kind: pack.microReinforcements[0].kind,
      promptTr: pack.microReinforcements[0].promptTr,
      options: clientMicroOptions(pack.microReinforcements[0], attemptId),
    },
  };
}

export async function getPersonalCollection(profileId: string) {
  await ensureWordLabReady();
  const db = await getDb();
  const [masteryRows, publishedSenses] = await Promise.all([
    db
      .select()
      .from(wlUserMastery)
      .where(eq(wlUserMastery.profileId, profileId))
      .orderBy(desc(wlUserMastery.updatedAt)),
    db
      .select()
      .from(wlSenses)
      .where(eq(wlSenses.status, "published"))
      .orderBy(asc(wlSenses.lemma)),
  ]);

  const masteryMap = new Map(masteryRows.map((r) => [r.senseId, rowToMastery(r)]));
  return publishedSenses.map((s) => {
    const pack = s.pack as WordPack;
    const m = masteryMap.get(s.id) ?? null;
    return {
      senseId: s.id,
      lemma: s.lemma,
      pos: s.pos,
      senseKey: s.senseKey,
      definitionEn: s.definitionEn,
      definitionTr: s.definitionTr,
      polarity: s.polarity,
      collocations: pack.collocations,
      mastery: m,
    };
  });
}

export async function listEditorialWordPacks() {
  await ensureWordLabReady();
  const db = await getDb();
  const [senses, runs] = await Promise.all([
    db.select().from(wlSenses).orderBy(desc(wlSenses.updatedAt)),
    db.select().from(wlGenerationRuns).orderBy(desc(wlGenerationRuns.startedAt)).limit(20),
  ]);
  return { senses, runs };
}

export async function updateEditorialWordPackStatus(
  senseId: string,
  status: "staging" | "published" | "rejected",
  reviewerId: string,
  editorialNotes?: string,
) {
  await ensureWordLabReady();
  const db = await getDb();
  await db
    .update(wlSenses)
    .set({
      status,
      editorialNotes: editorialNotes ?? null,
      reviewedBy: reviewerId,
      reviewedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(wlSenses.id, senseId));
}
