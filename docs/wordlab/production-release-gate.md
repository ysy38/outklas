# Outklas WordLab — Production Release Gate

> **Generated:** 2026-12-17T08:23:17.782Z · **Recommendation:** **NOT READY** · **Content:** 100/100 exact-version accepted · **Flags:** OFF · **Published:** 0 / 100
>
> Technical closure after this gate: [technical-release-closure.md](technical-release-closure.md). Local PostgreSQL evidence passed. Hosted Supabase evidence did not. Production flags stay off.

Factory acceptance is not publication. `WORDLAB_PUBLIC_APPROVALS` remains `[]`. `WORDLAB_ENABLED` and `NEXT_PUBLIC_WORDLAB_ENABLED` remain unset. No production migration was applied. Core 300 was not started. Phase B, the real 100-entry internal PDF, was not rendered here.

## 1. Verdict

**NOT READY for production.**

Essential 100 content is now **100/100** exact-version editorial approval and factory acceptance. Neon may render the Phase B internal release-candidate PDF from these frozen RAW packs. Turning WordLab on in production is still blocked: there is no isolated hosted Supabase proof, the production project must not receive `20261209100000_wordlab.sql` yet, and the live player was not exercised in a browser with flags ON.

## 2. Content — `editorial-release-closure-v1-verify`

Judge-only Gemini on the 12 repaired packs. Writer was not called. Budget cap $0.50. Estimated spend **$0.10478**. Prior campaign judge-only total was $0.801053; with this run the campaign judge total is **$0.905833**.

| Result | Count |
| --- | ---: |
| Accepted | 12 / 12 |
| Rejected | 0 |
| Contexts | 48 / 48 agreed, alt=0 |
| Reused exact-hash blinds | 36 |
| Fresh blinds | 12 |
| Fresh pack audits | 12 |

`undermine` and `contend` reused all 4 blinds (active recall / micro changes only). The other 10 packs re-ran only the changed contexts. Audits were fresh on all 12. `deficiency` tr1 (`concentration` still present) and `curb` ch1 (`fuel` plus H3 on `stimulate`) both passed blind alt=0 and audit.

| Sense | Version | Hash (12) | Fresh blinds |
| --- | --- | --- | --- |
| `wl-facilitate-v-enable` | 1.0.2 | `6c2cd2ddf396` | ch1 |
| `wl-trigger-v-initiate` | 1.0.2 | `3a87ee966aaf` | ch1, wd1 |
| `wl-undermine-v-weaken` | 1.0.2 | `d3eae72ce267` | none |
| `wl-scrutinize-v-examine` | 1.0.2 | `6d363c194e39` | ch1 |
| `wl-deficiency-n-lack` | 1.0.2 | `44497f0a9215` | tr1 |
| `wl-ambiguous-adj-unclear` | 1.0.2 | `eec0550f6473` | tr1 |
| `wl-inadvertently-adv-unintentionally` | 1.0.2 | `e1e7f86711fa` | tr1 |
| `wl-adversely-adv-unfavorably` | 1.0.2 | `e0c85b4d8947` | ch2, tr1 |
| `wl-contend-v-assert` | 1.0.2 | `043f881f2bba` | none |
| `wl-prevalence-n-widespread` | 1.0.3 | `5c11ed2ec29f` | ch1 |
| `wl-viable-adj-feasible` | 1.0.3 | `4a1df09be6cf` | ch1 |
| `wl-curb-v-restrain` | 1.0.3 | `cd8df2e30512` | ch1 |

`frc-005` `wl-allocate-v-distribute` stays `0fb5ae29d4e5`. Closed by runtime shuffle, not a content edit.

Canonical ledger, markdown ledger, freeze, and the draft approval manifest now point at these versions. The draft file is still `DRAFT_NOT_ACTIVATED`. It was not copied into `WORDLAB_PUBLIC_APPROVALS`.

Evidence: `.data/wordlab/runs/editorial-release-closure-v1-verify/summary.json`.

## 3. Freeze and import integrity

`src/content/wordlab/essential-100/` now holds RAW packs.

- 12 repaired files replaced from the verify records’ `pack` field. `compileWordPack` was not run on import.
- 88 other pack files were byte-unchanged, including `impede`, `scarcity`, `rule-out`, and `cope-with` (letterHint format exceptions).
- Pedagogical `hashWordPack` matches `index.json` for all 100.
- No `src/**/*.ts` or `src/**/*.tsx` imports `content/wordlab/essential-100`.
- The existing production client chunks under `.next/static` do not contain `wl-facilitate-v-enable` or the repaired ambiguous sentence. Answer keys are not in the client bundle from current imports. Rebuild after the freeze change is not required for that check, because the app does not import those JSON files.

Staging import, when a non-production database exists: upsert the RAW JSON `pack` objects as `status=staging`, then check `hashWordPack(pack) === index.contentHash`. Do not compile-on-import.

## 4. Runtime

Option shuffle is unchanged: deterministic Fisher–Yates from `sessionId:exerciseId` (public: `public:YYYY-MM-DD:exerciseId`). Display letters follow position. Grading, H3, and feedback use stable option ids. Same session keeps order across refresh and hints.

Attempt integrity, now in code and covered by the local isolation test:

- Unique index `wl_attempts_session_exercise` on `(session_id, exercise_id)` in the Drizzle schema, the SQL migration, and local runtime DDL.
- A second submit for the same session item with a different idempotency key returns `duplicate: true`, keeps the first answer’s correctness, and does not increment `totalAttempts`.
- A new `session_id` is still a new attempt, so spaced repetition is intact.
- Insert, mastery, and session progress run in one transaction. Unique violations are replayed as duplicates.

`wordlab.test.ts` filter `user isolation|Feature flag`: **2 passed**. The isolation case includes the distinct-key duplicate. `wordLabUsesHostedPostgres` is false for an empty env and true for a `postgresql://` URL.

## 5. Database security

| Check | Result |
| --- | --- |
| Isolated Supabase project or branch | **Not available.** Branching on production `mptxspvqkiqkkwbhbbqc` requires Pro. No plan was purchased. No migration was applied to production. Production still has no `wl_*` tables. |
| Hosted `ensureWordLabReady` | **Fail closed in code.** A `postgres://` or `postgresql://` URL probes `relrowsecurity` on `wl_sessions`, `wl_attempts`, `wl_senses`, `wl_exercises`, and `wl_user_mastery`. If any table is missing or RLS is off, it throws and does not create tables or seed starters. This path was not executed against a real Supabase project. |
| Local PGlite DDL | Still creates tables for the local file database only. That path is not hosted-Supabase proof. |
| `wordlab-rls.test.ts` | **2 passed** after the unique-index migration edit. Local `migratePglite` plus `SET ROLE`. Anon/authenticated cannot read unapproved packs or another user’s rows. This is not deployed-Supabase proof. |
| Flags and approvals | Empty approvals. Flags off. Public helpers stay empty. `/api/wordlab/*` stays closed while flags are off. |
| Two **account for** senses | Separate `senseId` values. Mastery key remains `(profile_id, sense_id)`. |

## 6. Browser UX

No browser automation tool was available in this session. The player was not opened with flags ON on desktop or mobile. These flows are still unverified in a real browser: context hunt, progressive hints and H3 elimination after shuffle, resonance, micro (including 2-option), active recall, word detective, transfer, session complete/resume, loading, empty, and error states.

Unit coverage exists for shuffle stability, H3 id stability, sanitized payloads, and the duplicate-submit rule. That is not a substitute for the player pass.

## 7. Tests and typecheck

| Check | Result |
| --- | --- |
| `wordlab.test.ts` isolation + flag predicate | **2 passed** (full file was 22/22 on Neon’s pre-verify run; this session re-ran the two security cases) |
| `wordlab-rls.test.ts` | **2 passed** (local PGlite) |
| `npx next build` | Passed earlier on 2026-12-17 (49/49). Not re-run after the JSON freeze, because the app does not import those files. |
| `tsc -p tsconfig.pipeline.json` | Exit 2. `judge-editorial-release-closure.ts` is clean. Historical errors remain in the older judge scripts and `recover.ts` (listed below). Next’s `tsconfig.json` excludes `pipeline` and the freeze JSON so the app build does not hide them. |

Known pipeline errors that remain outside this closure judge:

- `judge-editorial-batch.ts`, `batch1-closure`, `batch2`, `batch3`, `batch3-closure`, `batch4`, `batch4-closure`, `batch5`, `batch5-closure`: `costEstimate.usd` possibly null, and a few `Object is possibly 'null'`.
- `judge-editorial-batch4.ts` and `batch5.ts`: position-count records missing keys `a`–`e`.
- `recover.ts`: `null` assigned to `string`; `number | undefined` assigned to `number`.

## 8. Deploy and rollback

Do not deploy WordLab as a student feature yet.

When a free isolated database exists later:

1. Apply `supabase/migrations/20261209100000_wordlab.sql` only there.
2. Confirm RLS with real anon and authenticated clients, not only PGlite `SET ROLE`.
3. Point staging `DATABASE_URL` at that database. Hosted bootstrap must refuse to create tables.
4. Import the 100 RAW packs as staging. Check hashes. Leave them unpublished.
5. Browser-test with flags ON only in that environment, then turn the flags back OFF.
6. Publication is a separate decision: copy `docs/wordlab/public-approvals.draft.json` into `WORDLAB_PUBLIC_APPROVALS` only after that decision, and only for the exact sense + version + hash tuples.

Rollback if a later staging trial is enabled: set both flags OFF, set `WORDLAB_PUBLIC_APPROVALS` back to `[]`, and return the 100 senses to `staging`. Do not delete student attempt rows unless a dedicated wipe is approved.

## 9. Remaining blockers

1. No isolated hosted Supabase. Production migration stays unapplied.
2. Hosted fail-closed bootstrap is untested against a real Postgres URL.
3. Live player QA with flags ON was not run.
4. Pipeline TypeScript is not clean. The app build excludes that tree; the errors are still real in `tsconfig.pipeline.json`.
5. Public approvals and production flags stay off on purpose until 1–3 are closed.

## 10. Explicit recommendation

**NOT READY.**

Content confirmation for Neon: **100/100 exact-version editorial and factory acceptance.** Phase B PDF may be rendered from `src/content/wordlab/essential-100/` RAW packs. Do not publish. Do not turn production flags on. Do not apply the WordLab migration to `mptxspvqkiqkkwbhbbqc`. Do not start Core 300.
