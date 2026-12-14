begin;
alter table public.site_settings add column if not exists ceo_bio text
  not null default '' check (char_length(ceo_bio) <= 1200);
-- Existing edit_site_settings policy limits writes to active admins.
grant update (ceo_bio) on public.site_settings to authenticated;
commit;
