-- Explicit Data API grants for WordLab.
-- Answer-key tables stay unreachable by anon/authenticated.
-- Learner tables allow authenticated SELECT only; RLS still limits rows to auth.uid().
-- The Next.js server connects as the table owner and is not affected by these revokes.

revoke all on table
  public.wl_lexemes,
  public.wl_senses,
  public.wl_exercises,
  public.wl_sessions,
  public.wl_attempts,
  public.wl_user_mastery,
  public.wl_generation_runs
from public, anon, authenticated;

grant select on table
  public.wl_sessions,
  public.wl_attempts,
  public.wl_user_mastery
to authenticated;
