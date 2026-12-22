-- WordLab contextual vocabulary learning engine tables & RLS policies.
-- Follows Outklas security conventions: server connects as owner; public/authenticated
-- PostgREST clients are strictly isolated to their own rows and never see answer keys or hints.

CREATE TABLE IF NOT EXISTS wl_lexemes (
  id text PRIMARY KEY,
  lemma text NOT NULL UNIQUE,
  canonical_form text NOT NULL,
  category text NOT NULL,
  source_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
  source_pages jsonb NOT NULL DEFAULT '[]'::jsonb,
  osym_evidence_hits integer NOT NULL DEFAULT 0,
  priority_score integer NOT NULL DEFAULT 50,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS wl_senses (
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
  pack jsonb NOT NULL,
  review_evidence jsonb,
  editorial_notes text,
  reviewed_by uuid,
  reviewed_at timestamptz,
  run_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS wl_senses_status_priority ON wl_senses (status, priority_score);
CREATE UNIQUE INDEX IF NOT EXISTS wl_senses_lemma_pos_key ON wl_senses (lemma, pos, sense_key);

CREATE TABLE IF NOT EXISTS wl_exercises (
  id text PRIMARY KEY,
  sense_id text NOT NULL,
  kind text NOT NULL,
  domain text,
  content_version text NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS wl_exercises_sense_kind ON wl_exercises (sense_id, kind);

CREATE TABLE IF NOT EXISTS wl_sessions (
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
);

CREATE INDEX IF NOT EXISTS wl_sessions_profile_day_mode ON wl_sessions (profile_id, day, mode);

CREATE TABLE IF NOT EXISTS wl_attempts (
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
);

CREATE INDEX IF NOT EXISTS wl_attempts_profile_sense ON wl_attempts (profile_id, sense_id, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS wl_attempts_session_exercise ON wl_attempts (session_id, exercise_id);

CREATE TABLE IF NOT EXISTS wl_user_mastery (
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
);

CREATE INDEX IF NOT EXISTS wl_user_mastery_due ON wl_user_mastery (profile_id, due_at);

CREATE TABLE IF NOT EXISTS wl_generation_runs (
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
);

-- Enable Row Level Security on all WordLab tables
ALTER TABLE wl_lexemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE wl_senses ENABLE ROW LEVEL SECURITY;
ALTER TABLE wl_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE wl_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE wl_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE wl_user_mastery ENABLE ROW LEVEL SECURITY;
ALTER TABLE wl_generation_runs ENABLE ROW LEVEL SECURITY;

-- User-isolated SELECT-only policies (all writes go through authenticated Next.js server handlers).
-- No SELECT policy on wl_senses, wl_exercises, wl_lexemes, or wl_generation_runs so answer keys,
-- hidden hints, explanations, and staging packs are never exposed to client-side Supabase keys.
CREATE POLICY wl_sessions_own ON wl_sessions
  FOR SELECT TO authenticated
  USING (profile_id = (SELECT auth.uid()));

CREATE POLICY wl_attempts_own ON wl_attempts
  FOR SELECT TO authenticated
  USING (profile_id = (SELECT auth.uid()));

CREATE POLICY wl_user_mastery_own ON wl_user_mastery
  FOR SELECT TO authenticated
  USING (profile_id = (SELECT auth.uid()));
