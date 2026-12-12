-- OPEN PLAY · EL HILO ROJO editorial workspace
-- Run this script in the OPEN PLAY Supabase SQL Editor.
-- This version provisions one owner only. Pepe's blog is not included.
-- Never place a service_role key in browser code.

create table if not exists public.editorial_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role = 'owner'),
  created_at timestamptz not null default now()
);

create table if not exists public.editorial_posts (
  id uuid primary key default gen_random_uuid(),
  blog_slug text not null default 'el-hilo-rojo' check (blog_slug = 'el-hilo-rojo'),
  author_id uuid not null references auth.users(id),
  source_language text not null check (source_language in ('es','en')),
  slug text not null,
  title text not null check (char_length(title) between 1 and 220),
  excerpt text not null default '',
  body text not null default '',
  category text not null default '',
  cover_image_url text,
  cover_image_alt text,
  status text not null default 'draft' check (status in ('draft','review','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  unique (blog_slug, slug)
);

create table if not exists public.editorial_translations (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.editorial_posts(id) on delete cascade,
  language text not null check (language in ('es','en','it','fr','pt-BR','de')),
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  status text not null default 'draft' check (status in ('draft','review','approved')),
  updated_at timestamptz not null default now(),
  approved_at timestamptz,
  unique (post_id, language)
);

create index if not exists editorial_posts_status_idx
  on public.editorial_posts(status, published_at desc);
create index if not exists editorial_translations_post_language_idx
  on public.editorial_translations(post_id, language, status);

create or replace function public.editorial_is_owner()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.editorial_members m
    where m.user_id = (select auth.uid()) and m.role = 'owner'
  );
$$;

revoke all on function public.editorial_is_owner() from public;
grant execute on function public.editorial_is_owner() to authenticated;

alter table public.editorial_members enable row level security;
alter table public.editorial_posts enable row level security;
alter table public.editorial_translations enable row level security;

drop policy if exists "Editorial owners read members" on public.editorial_members;
create policy "Editorial owner reads own membership"
on public.editorial_members for select to authenticated
using (user_id = (select auth.uid()) and public.editorial_is_owner());

drop policy if exists "Public read published editorial posts" on public.editorial_posts;
create policy "Public read published El Hilo Rojo posts"
on public.editorial_posts for select to anon, authenticated
using (status = 'published');

drop policy if exists "Editorial members read their blog posts" on public.editorial_posts;
drop policy if exists "Editorial members create posts in assigned blog" on public.editorial_posts;
drop policy if exists "Editorial members update posts in assigned blog" on public.editorial_posts;
drop policy if exists "Editorial members delete posts in assigned blog" on public.editorial_posts;
create policy "Owner manages El Hilo Rojo posts"
on public.editorial_posts for all to authenticated
using (public.editorial_is_owner())
with check (public.editorial_is_owner() and author_id = (select auth.uid()));

drop policy if exists "Public read approved translations of published posts" on public.editorial_translations;
create policy "Public read approved El Hilo Rojo translations"
on public.editorial_translations for select to anon, authenticated
using (
  status = 'approved'
  and exists (
    select 1 from public.editorial_posts p
    where p.id = post_id and p.status = 'published'
  )
);

drop policy if exists "Editorial members read translations" on public.editorial_translations;
drop policy if exists "Editorial members create translations" on public.editorial_translations;
drop policy if exists "Editorial members update translations" on public.editorial_translations;
drop policy if exists "Editorial members delete translations" on public.editorial_translations;
create policy "Owner manages El Hilo Rojo translations"
on public.editorial_translations for all to authenticated
using (
  exists (select 1 from public.editorial_posts p where p.id = post_id and public.editorial_is_owner())
)
with check (
  exists (select 1 from public.editorial_posts p where p.id = post_id and public.editorial_is_owner())
);

grant usage on schema public to anon, authenticated;
grant select on public.editorial_posts, public.editorial_translations to anon, authenticated;
grant insert, update, delete on public.editorial_posts, public.editorial_translations to authenticated;
grant select on public.editorial_members to authenticated;

-- After creating/confirming your account under Supabase Authentication > Users,
-- copy its UUID and run this INSERT separately:
-- insert into public.editorial_members (user_id, role)
-- values ('YOUR_AUTH_USER_UUID', 'owner');
