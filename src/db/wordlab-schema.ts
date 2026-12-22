import { boolean, index, integer, json, jsonb, pgTable, primaryKey, real, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";

export const wlLexemes = pgTable("wl_lexemes", {
  id: text("id").primaryKey(),
  lemma: text("lemma").notNull().unique(),
  canonicalForm: text("canonical_form").notNull(),
  category: text("category").notNull(),
  sourceIds: jsonb("source_ids").$type<number[]>().notNull().default([]),
  sourcePages: jsonb("source_pages").$type<number[]>().notNull().default([]),
  osymEvidenceHits: integer("osym_evidence_hits").notNull().default(0),
  priorityScore: integer("priority_score").notNull().default(50),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const wlSenses = pgTable(
  "wl_senses",
  {
    id: text("id").primaryKey(), // stable senseId
    lexemeId: text("lexeme_id").notNull(),
    lemma: text("lemma").notNull(),
    pos: text("pos").notNull(),
    senseKey: text("sense_key").notNull(),
    definitionEn: text("definition_en").notNull(),
    definitionTr: text("definition_tr").notNull(),
    polarity: text("polarity").notNull(),
    contentVersion: text("content_version").notNull(),
    schemaVersion: text("schema_version").notNull(),
    /** staging | published | rejected */
    status: text("status").notNull().default("staging"),
    priorityScore: integer("priority_score").notNull().default(50),
    /** Full validated WordPack. json, not jsonb, so accepted key order and content hashes survive a roundtrip. */
    pack: json("pack").notNull(),
    /** Blind judge & audit telemetry for editorial review. */
    reviewEvidence: jsonb("review_evidence"),
    editorialNotes: text("editorial_notes"),
    reviewedBy: uuid("reviewed_by"),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    runId: text("run_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("wl_senses_status_priority").on(table.status, table.priorityScore),
    uniqueIndex("wl_senses_lemma_pos_key").on(table.lemma, table.pos, table.senseKey),
  ],
);

export const wlExercises = pgTable(
  "wl_exercises",
  {
    id: text("id").primaryKey(), // exerciseId
    senseId: text("sense_id").notNull(),
    /** context_hunt | word_detective | transfer | active_recall | micro_reinforcement */
    kind: text("kind").notNull(),
    domain: text("domain"),
    contentVersion: text("content_version").notNull(),
    /** Full exercise payload including server-only answer key & hints. json preserves key order. */
    payload: json("payload").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("wl_exercises_sense_kind").on(table.senseId, table.kind)],
);

export const wlSessions = pgTable(
  "wl_sessions",
  {
    id: uuid("id").primaryKey(),
    profileId: uuid("profile_id").notNull(),
    /** daily | revenge */
    mode: text("mode").notNull(),
    day: text("day").notNull(), // YYYY-MM-DD
    /** active | completed */
    status: text("status").notNull().default("active"),
    /** Ordered PlannedSessionSlot[] */
    slots: jsonb("slots").notNull(),
    /** Server-tracked hint state per exerciseId: { [exerciseId]: maxHintLevelRevealed } */
    hintState: jsonb("hint_state").$type<Record<string, number>>().notNull().default({}),
    completedCount: integer("completed_count").notNull().default(0),
    correctCount: integer("correct_count").notNull().default(0),
    coverageLimitations: jsonb("coverage_limitations").$type<string[]>().notNull().default([]),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    completedAt: timestamp("completed_at", { withTimezone: true }),
  },
  (table) => [
    index("wl_sessions_profile_day_mode").on(table.profileId, table.day, table.mode),
  ],
);

export const wlAttempts = pgTable(
  "wl_attempts",
  {
    id: uuid("id").primaryKey(),
    idempotencyKey: text("idempotency_key").notNull().unique(),
    profileId: uuid("profile_id").notNull(),
    sessionId: uuid("session_id").notNull(),
    senseId: text("sense_id").notNull(),
    exerciseId: text("exercise_id").notNull(),
    kind: text("kind").notNull(),
    submittedResponse: text("submitted_response").notNull(),
    correct: boolean("correct").notNull(),
    hintsUsed: integer("hints_used").notNull().default(0),
    durationMs: integer("duration_ms").notNull().default(0),
    isFirstAttempt: boolean("is_first_attempt").notNull().default(true),
    countedIndependent: boolean("counted_independent").notNull().default(false),
    contentVersion: text("content_version").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("wl_attempts_profile_sense").on(table.profileId, table.senseId, table.createdAt),
    uniqueIndex("wl_attempts_session_exercise").on(table.sessionId, table.exerciseId),
  ],
);

export const wlUserMastery = pgTable(
  "wl_user_mastery",
  {
    profileId: uuid("profile_id").notNull(),
    senseId: text("sense_id").notNull(),
    /** NEW | DISCOVERED | LEARNING | RETAINED | MASTERED */
    state: text("state").notNull().default("NEW"),
    contextualRecognitionCount: integer("contextual_recognition_count").notNull().default(0),
    activeRecallCount: integer("active_recall_count").notNull().default(0),
    unseenTransferCount: integer("unseen_transfer_count").notNull().default(0),
    independentSuccessDays: jsonb("independent_success_days").$type<string[]>().notNull().default([]),
    seenExerciseIds: jsonb("seen_exercise_ids").$type<string[]>().notNull().default([]),
    consecutiveIndependentSuccesses: integer("consecutive_independent_successes").notNull().default(0),
    lapses: integer("lapses").notNull().default(0),
    lastIntervalDays: real("last_interval_days").notNull().default(0),
    dueAt: timestamp("due_at", { withTimezone: true }).notNull().defaultNow(),
    lastReviewedAt: timestamp("last_reviewed_at", { withTimezone: true }),
    unresolvedMistake: boolean("unresolved_mistake").notNull().default(false),
    lastMissedExerciseId: text("last_missed_exercise_id"),
    unseenPoolExhausted: boolean("unseen_pool_exhausted").notNull().default(false),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.profileId, table.senseId] }),
    index("wl_user_mastery_due").on(table.profileId, table.dueAt),
  ],
);

export const wlGenerationRuns = pgTable("wl_generation_runs", {
  id: text("id").primaryKey(),
  mode: text("mode").notNull(), // dry_run | pilot | production
  status: text("status").notNull(), // running | completed | budget_stopped | failed
  writerModel: text("writer_model").notNull(),
  judgeModel: text("judge_model").notNull(),
  promptVersions: jsonb("prompt_versions").notNull(),
  targetCount: integer("target_count").notNull(),
  acceptedCount: integer("accepted_count").notNull().default(0),
  rejectedCount: integer("rejected_count").notNull().default(0),
  repairedCount: integer("repaired_count").notNull().default(0),
  tokenUsage: jsonb("token_usage").notNull(),
  estimatedCostUsd: real("estimated_cost_usd"),
  providerBilledCostUsd: real("provider_billed_cost_usd"),
  budgetCapUsd: real("budget_cap_usd").notNull(),
  latencyMs: integer("latency_ms").notNull().default(0),
  rejectionReasons: jsonb("rejection_reasons").$type<Record<string, number>>().notNull().default({}),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
});
