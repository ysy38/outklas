-- jsonb reorders object keys, so hashWordPack of a stored pack diverges from the
-- frozen file hash even when every value is identical. json preserves the inserted
-- key order, which is what the accepted content hash was computed from.
-- This does not change pedagogical content or the hash function.
-- Already-stored jsonb values stay reordered until the frozen RAW packs are imported again.

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'wl_senses' and column_name = 'pack' and data_type = 'jsonb'
  ) then
    alter table public.wl_senses alter column pack type json using pack::text::json;
  end if;
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'wl_exercises' and column_name = 'payload' and data_type = 'jsonb'
  ) then
    alter table public.wl_exercises alter column payload type json using payload::text::json;
  end if;
end $$;
