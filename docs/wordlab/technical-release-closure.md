# WordLab — Technical Release Closure

> **Generated:** 2026-12-21T12:41:00.000Z · **Content:** frozen, not reopened · **Published:** 0 / 100 · **Production flags:** OFF

| Evidence | Verdict |
| --- | --- |
| Student acceptance | **8 / 8** |
| Hosted Supabase | **PASS** — isolated staging `ukunmvwbnwxiywgjnvdq` (`outklas-staging`) |
| Production release | **READY** — production writes and flag activation still require owner authorization |

No Writer or Judge calls. No content edits. No production migration, publication, or flag activation. `WORDLAB_PUBLIC_APPROVALS` remains `[]`. Production project `mptxspvqkiqkkwbhbbqc` still has **0** `wl_*` tables.

The owner-supplied ref `mptxspvqkiqkkwbhbbqc` is the production project (`supabase-coral-cushion`, created 2026-10-03). It was verified read-only and was not migrated. Hosted writes went only to staging `ukunmvwbnwxiywgjnvdq`, created 2026-12-21.

## 1. Session summary persistence

`startOrResumeWordLabSession` now returns `independentCorrectCount` and `assistedCorrectCount` from persisted non-micro attempts. The workout player initializes the summary from those values. Mastery, retry, and duplicate-submit semantics are unchanged.

Production-build browser proof on `http://127.0.0.1:3112` with the 100 frozen packs:

| Moment | Completed | Correct | Independent | Assisted |
| --- | ---: | ---: | ---: | ---: |
| Before reload | 7 | 6 | 5 | 1 |
| After reload | 7 | 6 | 5 | 1 |

The session included one assisted correct, one incorrect, five independent corrects, and a duplicate submit that did not change the counts. After reload the summary still showed **Bağımsız Doğru** / **İpuçlu Doğru**. Evidence: `.data/wordlab-summary-reload-browser.json`.

## 2. TypeScript, tests, build

| Check | Result |
| --- | --- |
| `tsc -p tsconfig.json --noEmit` | **PASS** |
| `tsc -p tsconfig.pipeline.json --noEmit` | **PASS** |
| `wordlab.test.ts`, `wordlab-rls.test.ts`, `lexicon.test.ts`, `wordlab-factory.test.ts` | **44 / 44 passed** |
| `npx next build` after deleting `.next` | **PASS**, 49/49 static pages |

## 3. Hosted Supabase

Staging only. Production was not written.

| Check | Result |
| --- | --- |
| Project ref is not production | **PASS** — supplied ref is production; staging is `outklas-staging` |
| Fail-closed bootstrap before WordLab tables | **PASS** — refused to create `wl_*` tables |
| Migrations `20261209100000`, `20261217085935`, `20261217140000` | **PASS** on staging |
| Hosted bootstrap after migration | **PASS** — `securityErrors: []` |
| Real Supabase Auth sign-in for two users | **PASS** |
| RLS, client grants, answer-key protection | **PASS** — anon 401 / authenticated 403 on `wl_senses` and `wl_exercises`; client INSERT 403 |
| Cross-user isolation | **PASS** — each user saw only their own session |
| Concurrent duplicate submit | **PASS** — 1 attempt, 1 duplicate, counts incremented once |
| Idempotent import of 100 frozen packs | **PASS** — 100 senses, 700 exercises, 0 published, hashes match |

Evidence: `.data/wordlab-hosted-staging-verify.json`. Staging packs remain `status = staging`.

## 4. Deploy

Do not deploy until the owner authorizes production writes and flags.

1. Keep `WORDLAB_PUBLIC_APPROVALS=[]`, `WORDLAB_ENABLED` unset, and `NEXT_PUBLIC_WORDLAB_ENABLED` unset.
2. Apply these migrations to production `mptxspvqkiqkkwbhbbqc` only after owner authorization:
   - `supabase/migrations/20261209100000_wordlab.sql`
   - `supabase/migrations/20261217085935_wordlab_api_grants.sql`
   - `supabase/migrations/20261217140000_wordlab_preserve_pack_json.sql`
3. Confirm hosted bootstrap succeeds and `ensureWordLabReady` does not create tables.
4. Import the 100 RAW packs from `src/content/wordlab/essential-100/` as `status=staging`. Check `hashWordPack`. Do not compile on import.
5. Enable `WORDLAB_ENABLED=1` and `NEXT_PUBLIC_WORDLAB_ENABLED=1` only after that authorization.
6. Publication is a separate decision: copy `docs/wordlab/public-approvals.draft.json` into `WORDLAB_PUBLIC_APPROVALS` only for the exact sense + version + hash tuples.

## 5. Rollback

1. Set `WORDLAB_ENABLED` and `NEXT_PUBLIC_WORDLAB_ENABLED` off.
2. Set `WORDLAB_PUBLIC_APPROVALS` back to `[]`.
3. Return any published WordLab senses to `staging`.
4. Do not delete student attempt rows unless a dedicated wipe is approved.
5. Leave the WordLab tables in place unless the owner authorizes a schema rollback.

## 6. Explicit recommendation

**Student acceptance 8/8. Hosted Supabase PASS. Production READY**, pending owner authorization for the production migration, publication, and flags.
