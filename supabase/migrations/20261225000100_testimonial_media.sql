alter table public.testimonials
  add column drive_url text check (drive_url ~ '^https://drive\.google\.com/file/d/[A-Za-z0-9_-]{10,150}/preview(\?resourcekey=[A-Za-z0-9_-]{1,150})?$'),
  add column cover_path text check (cover_path ~ ('^' || author_id::text || '/[[:alnum:]_-]+\.(jpg|png|webp|avif)$')),
  drop constraint testimonials_quote_check,
  add constraint testimonials_quote_check check (
    char_length(trim(quote)) <= 3000 and (char_length(trim(quote)) > 0 or video_path is not null or drive_url is not null)
  ),
  add constraint single_testimonial_video check (video_path is null or drive_url is null);
grant insert (drive_url,cover_path), update (drive_url,cover_path) on public.testimonials to authenticated;
create index testimonial_cover_path on public.testimonials(cover_path) where cover_path is not null;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('testimonial-covers','testimonial-covers',false,8388608,array['image/jpeg','image/png','image/webp','image/avif']);
create function klexford_private.testimonial_cover_published(object_path text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.testimonials where cover_path=object_path and status='published');
$$;
-- A cover can be attached to a draft while another editor is cleaning up an
-- earlier revision. Serialize attachment and deletion for this object name.
create function klexford_private.testimonial_cover_unused(object_path text) returns boolean
language plpgsql volatile security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(object_path,3));
  return not exists(select 1 from public.testimonials where cover_path=object_path);
end;
$$;
revoke all on function klexford_private.testimonial_cover_published(text), klexford_private.testimonial_cover_unused(text) from public,anon,authenticated;
grant execute on function klexford_private.testimonial_cover_published(text) to anon,authenticated;
grant execute on function klexford_private.testimonial_cover_unused(text) to authenticated;
create policy klexford_public_testimonial_covers on storage.objects for select to anon,authenticated
using (bucket_id='testimonial-covers' and klexford_private.testimonial_cover_published(name));
create policy klexford_staff_testimonial_covers on storage.objects for select to authenticated
using (bucket_id='testimonial-covers' and ((select klexford_private.is_admin()) or (split_part(name,'/',1)=(select auth.uid())::text and (select klexford_private.can('testimonials.manage')))));
create policy klexford_new_testimonial_covers on storage.objects for insert to authenticated
with check (bucket_id='testimonial-covers' and name ~ '^[0-9a-f-]{36}/[[:alnum:]_-]+\.(jpg|png|webp|avif)$'
  and ((select klexford_private.is_admin()) or (split_part(name,'/',1)=(select auth.uid())::text and (select klexford_private.can('testimonials.manage')))));
create policy klexford_cleanup_testimonial_covers on storage.objects for delete to authenticated
using (bucket_id='testimonial-covers' and klexford_private.testimonial_cover_unused(name)
  and ((select klexford_private.is_admin()) or (split_part(name,'/',1)=(select auth.uid())::text and (select klexford_private.can('testimonials.manage')))));
create function klexford_private.check_testimonial_cover() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if new.cover_path is not null then
    perform pg_advisory_xact_lock(hashtextextended(new.cover_path,3));
    if not exists (select 1 from storage.objects where bucket_id='testimonial-covers' and name=new.cover_path) then
      raise exception 'Upload the cover before saving.' using errcode='23514';
    end if;
  end if;
  return new;
end;
$$;
revoke all on function klexford_private.check_testimonial_cover() from public,anon,authenticated;
create trigger require_cover_object before insert or update of cover_path,status on public.testimonials
for each row execute function klexford_private.check_testimonial_cover();
