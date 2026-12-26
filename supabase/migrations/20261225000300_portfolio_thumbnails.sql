alter table public.portfolio_work
  add column drive_url text check (drive_url ~ '^https://drive\.google\.com/file/d/[A-Za-z0-9_-]{10,150}/preview(\?resourcekey=[A-Za-z0-9_-]{1,150})?$'),
  add constraint single_portfolio_video check (video_path is null or drive_url is null),
  add column thumbnail_path text check (thumbnail_path ~ ('^' || coalesce(author_id::text,'[0-9a-f-]{36}') || '/[[:alnum:]_-]+\.(jpg|png|webp|avif)$')),
  add constraint thumbnail_requires_video check (thumbnail_path is null or video_path is not null or drive_url is not null);
grant insert (drive_url,thumbnail_path), update (drive_url,thumbnail_path) on public.portfolio_work to authenticated;
create index portfolio_thumbnail_path on public.portfolio_work(thumbnail_path) where thumbnail_path is not null;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('portfolio-thumbnails','portfolio-thumbnails',false,8388608,array['image/jpeg','image/png','image/webp','image/avif']);
create function klexford_private.portfolio_thumbnail_published(object_path text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.portfolio_work where thumbnail_path=object_path and status='published');
$$;
-- A thumbnail can be attached to a draft while another editor is cleaning up an
-- earlier revision. Serialize attachment and deletion for this object name.
create function klexford_private.portfolio_thumbnail_unused(object_path text) returns boolean
language plpgsql volatile security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(object_path,5));
  return not exists(select 1 from public.portfolio_work where thumbnail_path=object_path);
end;
$$;
revoke all on function klexford_private.portfolio_thumbnail_published(text), klexford_private.portfolio_thumbnail_unused(text) from public,anon,authenticated;
grant execute on function klexford_private.portfolio_thumbnail_published(text) to anon,authenticated;
grant execute on function klexford_private.portfolio_thumbnail_unused(text) to authenticated;
create policy klexford_public_portfolio_thumbnails on storage.objects for select to anon,authenticated
using (bucket_id='portfolio-thumbnails' and klexford_private.portfolio_thumbnail_published(name));
create policy klexford_staff_portfolio_thumbnails on storage.objects for select to authenticated
using (bucket_id='portfolio-thumbnails' and ((select klexford_private.is_admin()) or (split_part(name,'/',1)=(select auth.uid())::text and (select klexford_private.can('work.manage')))));
create policy klexford_new_portfolio_thumbnails on storage.objects for insert to authenticated
with check (bucket_id='portfolio-thumbnails' and name ~ '^[0-9a-f-]{36}/[[:alnum:]_-]+\.(jpg|png|webp|avif)$'
  and ((select klexford_private.is_admin()) or (split_part(name,'/',1)=(select auth.uid())::text and (select klexford_private.can('work.manage')))));
create policy klexford_cleanup_portfolio_thumbnails on storage.objects for delete to authenticated
using (bucket_id='portfolio-thumbnails' and klexford_private.portfolio_thumbnail_unused(name)
  and ((select klexford_private.is_admin()) or (split_part(name,'/',1)=(select auth.uid())::text and (select klexford_private.can('work.manage')))));
create function klexford_private.check_portfolio_thumbnail() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if new.thumbnail_path is not null then
    perform pg_advisory_xact_lock(hashtextextended(new.thumbnail_path,5));
    if not exists (select 1 from storage.objects where bucket_id='portfolio-thumbnails' and name=new.thumbnail_path) then
      raise exception 'Upload the thumbnail before saving.' using errcode='23514';
    end if;
  end if;
  return new;
end;
$$;
revoke all on function klexford_private.check_portfolio_thumbnail() from public,anon,authenticated;
create trigger require_thumbnail_object before insert or update of thumbnail_path,status on public.portfolio_work
for each row execute function klexford_private.check_portfolio_thumbnail();
