-- OPEN PLAY · Editorial Studio expansion
-- Backward-compatible migration: keeps El Hilo Rojo working while enabling
-- section-based editorial content for the rest of OPEN PLAY.
-- Run this in Supabase SQL Editor only after reviewing the branch changes.

begin;

alter table public.editorial_posts
  add column if not exists section_slug text not null default 'el-hilo-rojo';

alter table public.editorial_posts
  add column if not exists body_format text not null default 'plain';

alter table public.editorial_posts
  drop constraint if exists editorial_posts_blog_slug_check;

alter table public.editorial_posts
  drop constraint if exists editorial_posts_blog_slug_slug_key;

alter table public.editorial_posts
  drop constraint if exists editorial_posts_body_format_check;

alter table public.editorial_posts
  add constraint editorial_posts_body_format_check
  check (body_format in ('plain', 'html'));

alter table public.editorial_posts
  add constraint editorial_posts_section_slug_check
  check (section_slug in (
    'el-hilo-rojo',
    'art',
    'photography',
    'cinema',
    'music',
    'design',
    'history',
    'literature',
    'science',
    'technology',
    'sports',
    'culture',
    'featured'
  ));

alter table public.editorial_posts
  add constraint editorial_posts_scope_slug_key
  unique (blog_slug, section_slug, slug);

create index if not exists editorial_posts_section_status_idx
  on public.editorial_posts(section_slug, status, updated_at desc);

-- Existing El Hilo Rojo records retain their current blog_slug and become
-- explicitly assigned to the El Hilo Rojo section.
update public.editorial_posts
set section_slug = 'el-hilo-rojo'
where blog_slug = 'el-hilo-rojo'
  and section_slug is distinct from 'el-hilo-rojo';

-- New general OPEN PLAY section articles will use blog_slug='open-play'
-- and a section_slug matching the page/area. El Hilo Rojo keeps its legacy
-- blog_slug='el-hilo-rojo' so its current public reader remains compatible.

commit;
