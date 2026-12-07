-- OPEN PLAY Culture — initial community database
-- Run this script in Supabase > SQL Editor for the OPEN PLAY project only.

create extension if not exists pgcrypto;

create table if not exists public.community_comments (
  id uuid primary key default gen_random_uuid(),
  page_path text not null,
  section_key text,
  display_name text not null check (char_length(display_name) between 1 and 80),
  topic text,
  comment_text text not null check (char_length(comment_text) between 2 and 4000),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id)
);

create table if not exists public.community_reviews (
  id uuid primary key default gen_random_uuid(),
  page_path text not null,
  section_key text,
  display_name text not null check (char_length(display_name) between 1 and 80),
  rating smallint not null check (rating between 1 and 5),
  review_text text check (review_text is null or char_length(review_text) <= 2000),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id)
);

create table if not exists public.community_events (
  id uuid primary key default gen_random_uuid(),
  page_path text not null,
  section_key text,
  event_type text not null check (event_type in ('like','share')),
  visitor_token text not null check (char_length(visitor_token) between 16 and 128),
  created_at timestamptz not null default now(),
  unique (page_path, section_key, event_type, visitor_token)
);

create table if not exists public.community_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);

create index if not exists community_comments_status_created_idx
  on public.community_comments(status, created_at desc);
create index if not exists community_comments_page_idx
  on public.community_comments(page_path, created_at desc);
create index if not exists community_reviews_status_created_idx
  on public.community_reviews(status, created_at desc);
create index if not exists community_events_page_created_idx
  on public.community_events(page_path, created_at desc);

alter table public.community_comments enable row level security;
alter table public.community_reviews enable row level security;
alter table public.community_events enable row level security;
alter table public.community_admins enable row level security;

create or replace function public.open_play_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.community_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.open_play_is_admin() from public;
grant execute on function public.open_play_is_admin() to anon, authenticated;

drop policy if exists "Public can submit comments for moderation" on public.community_comments;
create policy "Public can submit comments for moderation"
on public.community_comments for insert to anon, authenticated
with check (status = 'pending' and reviewed_at is null and reviewed_by is null);

drop policy if exists "Public can read approved comments" on public.community_comments;
create policy "Public can read approved comments"
on public.community_comments for select to anon, authenticated
using (status = 'approved');

drop policy if exists "Admins manage all comments" on public.community_comments;
create policy "Admins manage all comments"
on public.community_comments for all to authenticated
using (public.open_play_is_admin())
with check (public.open_play_is_admin());

drop policy if exists "Public can submit reviews for moderation" on public.community_reviews;
create policy "Public can submit reviews for moderation"
on public.community_reviews for insert to anon, authenticated
with check (status = 'pending' and reviewed_at is null and reviewed_by is null);

drop policy if exists "Public can read approved reviews" on public.community_reviews;
create policy "Public can read approved reviews"
on public.community_reviews for select to anon, authenticated
using (status = 'approved');

drop policy if exists "Admins manage all reviews" on public.community_reviews;
create policy "Admins manage all reviews"
on public.community_reviews for all to authenticated
using (public.open_play_is_admin())
with check (public.open_play_is_admin());

drop policy if exists "Visitors can record likes and shares" on public.community_events;
create policy "Visitors can record likes and shares"
on public.community_events for insert to anon, authenticated
with check (event_type in ('like','share'));

drop policy if exists "Admins read and manage events" on public.community_events;
create policy "Admins read and manage events"
on public.community_events for all to authenticated
using (public.open_play_is_admin())
with check (public.open_play_is_admin());

drop policy if exists "Admins can read admin list" on public.community_admins;
create policy "Admins can read admin list"
on public.community_admins for select to authenticated
using (public.open_play_is_admin());

grant usage on schema public to anon, authenticated;
grant insert, select on public.community_comments to anon, authenticated;
grant insert, select on public.community_reviews to anon, authenticated;
-- Authenticated administrators need these privileges to moderate submissions.
grant update, delete on public.community_comments to authenticated;
grant update, delete on public.community_reviews to authenticated;
grant insert on public.community_events to anon, authenticated;
grant select, insert, update, delete on public.community_events to authenticated;
grant select on public.community_admins to authenticated;

-- IMPORTANT: after creating your own user in Supabase Authentication,
-- add that user's UUID as the first admin from the SQL Editor:
-- insert into public.community_admins (user_id)
-- values ('PASTE-YOUR-AUTH-USER-UUID-HERE');
