begin;

create function public.save_expert_bio(previous_bio text, new_bio text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.profiles set bio = new_bio
  where id = auth.uid() and role = 'expert' and active
    and (bio = previous_bio or bio = new_bio);
  if not found then
    raise exception 'Profile access or bio changed. Reload before saving.' using errcode='P0001';
  end if;
end;
$$;
revoke all on function public.save_expert_bio(text,text) from public,anon,authenticated,service_role;
grant execute on function public.save_expert_bio(text,text) to authenticated;

commit;
