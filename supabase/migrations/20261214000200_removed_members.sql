begin;
alter table public.profiles add column if not exists removed boolean not null default false
  constraint removed_expert_inactive check (not removed or (role = 'expert' and not active));
-- The existing manage_experts policy limits updates to admins editing expert rows.
grant update (removed) on public.profiles to authenticated;
commit;
