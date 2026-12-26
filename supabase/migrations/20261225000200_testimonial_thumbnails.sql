alter table public.testimonials
  add column thumbnail_path text check (thumbnail_path ~ ('^' || author_id::text || '/[[:alnum:]_-]+\.(jpg|png|webp|avif)$')),
  add constraint thumbnail_requires_video check (thumbnail_path is null or video_path is not null or drive_url is not null);
grant insert (thumbnail_path), update (thumbnail_path) on public.testimonials to authenticated;
create index testimonial_thumbnail_path on public.testimonials(thumbnail_path) where thumbnail_path is not null;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('testimonial-thumbnails','testimonial-thumbnails',false,8388608,array['image/jpeg','image/png','image/webp','image/avif']);
create function klexford_private.testimonial_thumbnail_published(object_path text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.testimonials where thumbnail_path=object_path and status='published');
$$;
-- A thumbnail can be attached to a draft while another editor is cleaning up an
-- earlier revision. Serialize attachment and deletion for this object name.
create function klexford_private.testimonial_thumbnail_unused(object_path text) returns boolean
language plpgsql volatile security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(object_path,4));
  return not exists(select 1 from public.testimonials where thumbnail_path=object_path);
end;
$$;
revoke all on function klexford_private.testimonial_thumbnail_published(text), klexford_private.testimonial_thumbnail_unused(text) from public,anon,authenticated;
grant execute on function klexford_private.testimonial_thumbnail_published(text) to anon,authenticated;
grant execute on function klexford_private.testimonial_thumbnail_unused(text) to authenticated;
create policy klexford_public_testimonial_thumbnails on storage.objects for select to anon,authenticated
using (bucket_id='testimonial-thumbnails' and klexford_private.testimonial_thumbnail_published(name));
create policy klexford_staff_testimonial_thumbnails on storage.objects for select to authenticated
using (bucket_id='testimonial-thumbnails' and ((select klexford_private.is_admin()) or (split_part(name,'/',1)=(select auth.uid())::text and (select klexford_private.can('testimonials.manage')))));
create policy klexford_new_testimonial_thumbnails on storage.objects for insert to authenticated
with check (bucket_id='testimonial-thumbnails' and name ~ '^[0-9a-f-]{36}/[[:alnum:]_-]+\.(jpg|png|webp|avif)$'
  and ((select klexford_private.is_admin()) or (split_part(name,'/',1)=(select auth.uid())::text and (select klexford_private.can('testimonials.manage')))));
create policy klexford_cleanup_testimonial_thumbnails on storage.objects for delete to authenticated
using (bucket_id='testimonial-thumbnails' and klexford_private.testimonial_thumbnail_unused(name)
  and ((select klexford_private.is_admin()) or (split_part(name,'/',1)=(select auth.uid())::text and (select klexford_private.can('testimonials.manage')))));
create function klexford_private.check_testimonial_thumbnail() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if new.thumbnail_path is not null then
    perform pg_advisory_xact_lock(hashtextextended(new.thumbnail_path,4));
    if not exists (select 1 from storage.objects where bucket_id='testimonial-thumbnails' and name=new.thumbnail_path) then
      raise exception 'Upload the thumbnail before saving.' using errcode='23514';
    end if;
  end if;
  return new;
end;
$$;
revoke all on function klexford_private.check_testimonial_thumbnail() from public,anon,authenticated;
create trigger require_thumbnail_object before insert or update of thumbnail_path,status on public.testimonials
for each row execute function klexford_private.check_testimonial_thumbnail();
