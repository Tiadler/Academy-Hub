create table if not exists public.study_items (
 user_id uuid references auth.users on delete cascade not null default auth.uid(),
 item text not null check (length(item) between 1 and 180),
 value text not null check (length(value)<=30000),
 primary key(user_id,item)
);
alter table public.study_items enable row level security;
revoke all on public.study_items from anon, authenticated;
grant select, insert, update, delete on public.study_items to authenticated;
drop policy if exists own_study_items on public.study_items;
create policy own_study_items on public.study_items for all to authenticated
using (user_id = (select auth.uid()) and ((select auth.jwt())->'app_metadata'->>'study_user') in ('tiendd','duclv'))
with check (user_id = (select auth.uid()) and ((select auth.jwt())->'app_metadata'->>'study_user') in ('tiendd','duclv'));

-- Shared video library. Only the provisioned editor can publish or remove clips.
create table if not exists public.learning_videos (
 id uuid primary key,
 title text not null check (length(trim(title)) between 1 and 120),
 course text not null check (course ~ '^[a-z0-9-]+$'),
 week integer not null check (week between 0 and 999),
 source text not null check (length(source) <= 2048 and (source like 'https://%' or source ~ '^[0-9a-f-]{36}\.(mp4|webm)$')),
 created_at timestamptz not null default now(),
 unique(course,week,source)
);
create unique index if not exists learning_videos_unique_file on public.learning_videos(source)
 where source not like 'https://%';
alter table public.learning_videos enable row level security;
revoke all on public.learning_videos from anon,authenticated;
grant select,insert,delete on public.learning_videos to authenticated;
drop policy if exists learn_watch on public.learning_videos;
create policy learn_watch on public.learning_videos for select to authenticated
 using (((select auth.jwt())->'app_metadata'->>'study_user') in ('tiendd','duclv'));
drop policy if exists learn_add on public.learning_videos;
create policy learn_add on public.learning_videos for insert to authenticated
 with check (((select auth.jwt())->'app_metadata'->>'study_user') = 'tiendd');
drop policy if exists learn_remove on public.learning_videos;
create policy learn_remove on public.learning_videos for delete to authenticated
 using (((select auth.jwt())->'app_metadata'->>'study_user') = 'tiendd');

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
 values ('learning-videos','learning-videos',false,50000000,array['video/mp4','video/webm'])
 on conflict (id) do nothing;
do $$
begin
 if exists (select 1 from storage.buckets where id='learning-videos' and public is true)
 then raise exception 'learning-videos must be a private bucket';
 end if;
end $$;
drop policy if exists learn_read_files on storage.objects;
create policy learn_read_files on storage.objects for select to authenticated
 using (bucket_id='learning-videos' and ((select auth.jwt())->'app_metadata'->>'study_user') in ('tiendd','duclv'));
drop policy if exists learn_upload_files on storage.objects;
create policy learn_upload_files on storage.objects for insert to authenticated
 with check (bucket_id='learning-videos' and name ~ '^[0-9a-f-]{36}\.(mp4|webm)$'
 and ((select auth.jwt())->'app_metadata'->>'study_user')='tiendd');
drop policy if exists learn_delete_files on storage.objects;
create policy learn_delete_files on storage.objects for delete to authenticated
 using (bucket_id='learning-videos' and ((select auth.jwt())->'app_metadata'->>'study_user')='tiendd');
