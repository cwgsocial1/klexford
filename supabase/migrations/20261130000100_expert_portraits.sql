begin;

-- Small, normalized directory thumbnails are replaced atomically with the profile.
alter table public.profiles add column portrait text check (
  length(portrait) <= 200000 and portrait ~ '^/9j/[A-Za-z0-9+/]*={0,2}$'
);

create function public.save_expert_portrait(jpeg text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.profiles set portrait = jpeg
  where id = auth.uid() and role = 'expert' and active;
  if not found then
    raise exception 'An active expert account is required.' using errcode='42501';
  end if;
end;
$$;
revoke all on function public.save_expert_portrait(text) from public,anon,authenticated,service_role;
grant execute on function public.save_expert_portrait(text) to authenticated;

drop function public.list_team_experts();
create function public.list_team_experts()
returns table(display_name text, specialty text, bio text, portfolio_url text, portrait text)
language sql stable security definer set search_path = '' as $$
  select p.display_name, p.specialty, p.bio, p.portfolio_url, p.portrait
  from public.profiles p
  where p.role='expert' and p.active and p.email_verified and p.has_directory_name
    and btrim(p.display_name) <> '' and btrim(p.display_name) !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
  order by lower(p.display_name), p.id;
$$;
revoke all on function public.list_team_experts() from public,anon,authenticated,service_role;
grant execute on function public.list_team_experts() to anon,authenticated;

commit;
