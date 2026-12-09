/*
# Video submissions schema

1. Tables
   - user_roles: admin role rows per user
   - admin_emails: emails that become admin on first sign-in
   - videos: submitted videos with title, status, like count
   - video_likes: one like per device per video
2. Functions
   - has_role(user, role): definer function used by policies
   - grant_admin_on_signup trigger on auth.users
   - toggle_video_like(video, device): toggles a like, returns new count
3. Security
   - RLS on all tables; visitors read approved videos and insert pending ones;
     admins manage everything through has_role checks.
   - Grants for anon/authenticated/service_role.
   - Storage bucket "videos" with anon upload and admin read/delete.
*/

create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read their own roles" on public.user_roles
  for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

-- Emails that become admin when they sign in for the first time.
create table public.admin_emails (
  email text primary key,
  created_at timestamptz not null default now()
);
grant all on public.admin_emails to service_role;
alter table public.admin_emails enable row level security;

create or replace function public.grant_admin_on_signup()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  begin
    if new.email is not null and exists (
      select 1 from public.admin_emails where lower(email) = lower(new.email)
    ) then
      insert into public.user_roles (user_id, role) values (new.id, 'admin')
      on conflict (user_id, role) do nothing;
    end if;
  exception when others then
    raise warning 'grant_admin_on_signup failed: %', sqlerrm;
  end;
  return new;
end;
$$;
revoke execute on function public.grant_admin_on_signup() from public, anon, authenticated;
create trigger grant_admin_on_signup
  after insert on auth.users
  for each row execute function public.grant_admin_on_signup();

create table public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 80),
  submitter_name text check (submitter_name is null or char_length(submitter_name) between 1 and 40),
  file_path text not null unique check (file_path ~ '^[0-9a-f-]{36}\.(mp4|webm|mov)$'),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  like_count integer not null default 0,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
create index videos_status_created_idx on public.videos (status, created_at desc);
grant select, insert on public.videos to anon;
grant select, insert, update, delete on public.videos to authenticated;
grant all on public.videos to service_role;
alter table public.videos enable row level security;

create policy "Anyone can see approved videos" on public.videos
  for select to anon, authenticated using (status = 'approved');
create policy "Anyone can submit a pending video" on public.videos
  for insert to anon, authenticated
  with check (status = 'pending' and like_count = 0 and reviewed_at is null);
create policy "Admins can see all videos" on public.videos
  for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can update videos" on public.videos
  for update to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete videos" on public.videos
  for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create table public.video_likes (
  video_id uuid not null references public.videos(id) on delete cascade,
  device_id text not null,
  created_at timestamptz not null default now(),
  primary key (video_id, device_id)
);
grant all on public.video_likes to service_role;
alter table public.video_likes enable row level security;

-- One like per device per approved video; returns the new like count.
create or replace function public.toggle_video_like(_video_id uuid, _device_id text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count integer;
begin
  if _device_id is null or char_length(_device_id) not between 16 and 64 then
    raise exception 'invalid device id';
  end if;
  if not exists (select 1 from public.videos where id = _video_id and status = 'approved') then
    raise exception 'video not found';
  end if;
  if exists (select 1 from public.video_likes where video_id = _video_id and device_id = _device_id) then
    delete from public.video_likes where video_id = _video_id and device_id = _device_id;
  else
    insert into public.video_likes (video_id, device_id) values (_video_id, _device_id)
    on conflict do nothing;
  end if;
  update public.videos
    set like_count = (select count(*) from public.video_likes where video_id = _video_id)
    where id = _video_id
    returning like_count into new_count;
  return new_count;
end;
$$;
revoke execute on function public.toggle_video_like(uuid, text) from public;
grant execute on function public.toggle_video_like(uuid, text) to anon, authenticated, service_role;

-- Video files bucket and policies
insert into storage.buckets (id, name, public) values ('videos', 'videos', false)
  on conflict (id) do nothing;

create policy "Anyone can upload a video file" on storage.objects
  for insert to anon, authenticated
  with check (bucket_id = 'videos' and name ~ '^[0-9a-f-]{36}\.(mp4|webm|mov)$');
create policy "Anyone can read approved video files" on storage.objects
  for select to anon, authenticated
  using (
    bucket_id = 'videos'
    and exists (select 1 from public.videos v where v.file_path = name and v.status = 'approved')
  );
create policy "Admins can read all video files" on storage.objects
  for select to authenticated
  using (bucket_id = 'videos' and public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete video files" on storage.objects
  for delete to authenticated
  using (bucket_id = 'videos' and public.has_role(auth.uid(), 'admin'));
