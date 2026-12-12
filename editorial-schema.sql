-- OPEN PLAY Editorial CMS — two blogs, six languages, two access levels.
-- Run once in the OPEN PLAY Supabase SQL Editor.
-- Never put a Supabase service_role key in browser code.

create table if not exists public.editorial_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','author')),
  blog_slug text,
  created_at timestamptz not null default now(),
  constraint editorial_member_blog_check check (
    (role = 'owner' and blog_slug is null) or
    (role = 'author' and blog_slug in ('rincon-de-pepe-buenahora'))
  )
);

create table if not exists public.editorial_posts (
  id uuid primary key default gen_random_uuid(),
  blog_slug text not null check (blog_slug in ('el-hilo-rojo','rincon-de-pepe-buenahora')),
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

create index if not exists editorial_posts_blog_status_idx
  on public.editorial_posts(blog_slug, status, published_at desc);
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

create or replace function public.editorial_can_manage_blog(target_blog text)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.editorial_members m
    where m.user_id = (select auth.uid())
      and (m.role = 'owner' or (m.role = 'author' and m.blog_slug = target_blog))
  );
$$;

revoke all on function public.editorial_is_owner() from public;
revoke all on function public.editorial_can_manage_blog(text) from public;
grant execute on function public.editorial_is_owner() to authenticated;
grant execute on function public.editorial_can_manage_blog(text) to authenticated;

alter table public.editorial_members enable row level security;
alter table public.editorial_posts enable row level security;
alter table public.editorial_translations enable row level security;

drop policy if exists "Editorial owners read members" on public.editorial_members;
create policy "Editorial owners read members"
on public.editorial_members for select to authenticated
using (public.editorial_is_owner() or user_id = (select auth.uid()));

drop policy if exists "Public read published editorial posts" on public.editorial_posts;
create policy "Public read published editorial posts"
on public.editorial_posts for select to anon, authenticated
using (status = 'published');

drop policy if exists "Editorial members read their blog posts" on public.editorial_posts;
create policy "Editorial members read their blog posts"
on public.editorial_posts for select to authenticated
using (public.editorial_can_manage_blog(blog_slug));

drop policy if exists "Editorial members create posts in assigned blog" on public.editorial_posts;
create policy "Editorial members create posts in assigned blog"
on public.editorial_posts for insert to authenticated
with check (
  author_id = (select auth.uid())
  and public.editorial_can_manage_blog(blog_slug)
);

drop policy if exists "Editorial members update posts in assigned blog" on public.editorial_posts;
create policy "Editorial members update posts in assigned blog"
on public.editorial_posts for update to authenticated
using (public.editorial_can_manage_blog(blog_slug))
with check (public.editorial_can_manage_blog(blog_slug));

drop policy if exists "Editorial members delete posts in assigned blog" on public.editorial_posts;
create policy "Editorial members delete posts in assigned blog"
on public.editorial_posts for delete to authenticated
using (public.editorial_can_manage_blog(blog_slug));

drop policy if exists "Public read approved translations of published posts" on public.editorial_translations;
create policy "Public read approved translations of published posts"
on public.editorial_translations for select to anon, authenticated
using (
  status = 'approved'
  and exists (
    select 1 from public.editorial_posts p
    where p.id = post_id and p.status = 'published'
  )
);

drop policy if exists "Editorial members read translations" on public.editorial_translations;
create policy "Editorial members read translations"
on public.editorial_translations for select to authenticated
using (
  exists (
    select 1 from public.editorial_posts p
    where p.id = post_id and public.editorial_can_manage_blog(p.blog_slug)
  )
);

drop policy if exists "Editorial members create translations" on public.editorial_translations;
create policy "Editorial members create translations"
on public.editorial_translations for insert to authenticated
with check (
  exists (
    select 1 from public.editorial_posts p
    where p.id = post_id and public.editorial_can_manage_blog(p.blog_slug)
  )
);

drop policy if exists "Editorial members update translations" on public.editorial_translations;
create policy "Editorial members update translations"
on public.editorial_translations for update to authenticated
using (
  exists (
    select 1 from public.editorial_posts p
    where p.id = post_id and public.editorial_can_manage_blog(p.blog_slug)
  )
)
with check (
  exists (
    select 1 from public.editorial_posts p
    where p.id = post_id and public.editorial_can_manage_blog(p.blog_slug)
  )
);

drop policy if exists "Editorial members delete translations" on public.editorial_translations;
create policy "Editorial members delete translations"
on public.editorial_translations for delete to authenticated
using (
  exists (
    select 1 from public.editorial_posts p
    where p.id = post_id and public.editorial_can_manage_blog(p.blog_slug)
  )
);

grant usage on schema public to anon, authenticated;
grant select on public.editorial_posts, public.editorial_translations to anon, authenticated;
grant insert, update, delete on public.editorial_posts, public.editorial_translations to authenticated;
grant select on public.editorial_members to authenticated;

-- After both Auth users exist, replace the UUID placeholders and run:
-- insert into public.editorial_members (user_id, role, blog_slug)
-- values ('YOUR_AUTH_USER_UUID', 'owner', null);
-- insert into public.editorial_members (user_id, role, blog_slug)
-- values ('PEPE_AUTH_USER_UUID', 'author', 'rincon-de-pepe-buenahora');
--
-- Only the owner can read the member roster. Pepe can manage only his assigned blog.
