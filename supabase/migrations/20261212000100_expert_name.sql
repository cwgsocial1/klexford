begin;

create or replace function public.save_expert_name(previous_name text, new_name text)
returns void language plpgsql security definer set search_path = '' as $$
declare
  cleaned text := btrim(new_name);
begin
  if cleaned is null or cleaned !~ '[^[:space:]]' or char_length(cleaned) > 160
     or cleaned ~ '[@[:cntrl:]]' then
    raise exception 'Invalid display name' using errcode='22023';
  end if;
  update public.profiles set display_name = cleaned
  where id = auth.uid() and role = 'expert' and active
    and (display_name = previous_name or display_name = cleaned);
  if not found then
    raise exception 'Name or access changed. Refresh before saving.' using errcode='P0001';
  end if;
end;
$$;
revoke all on function public.save_expert_name(text,text) from public,anon,authenticated,service_role;
grant execute on function public.save_expert_name(text,text) to authenticated;

commit;
