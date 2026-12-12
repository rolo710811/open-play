-- OPEN PLAY · Editorial Studio expansion
-- Backward-compatible migration: preserves El Hilo Rojo and enables
-- section-based articles for the other OPEN PLAY editorial areas.
-- Review this migration before running it in the Supabase SQL Editor.

begin;

alter table public.editorial_posts
  add column if not exists section_slug text not null default 'el-hilo-rojo',
  add column if not exists body_format text not null default 'plain';

alter table public.editorial_translations
  add column if not exists body_format text not null default 'plain';

-- Remove the original one-blog-only constraint and one-blog slug uniqueness.
alter table public.editorial_posts
  drop constraint if exists editorial_posts_blog_slug_check,
  drop constraint if exists editorial_posts_blog_slug_slug_key,
  drop constraint if exists editorial_posts_body_format_check,
  drop constraint if exists editorial_posts_section_slug_check,
  drop constraint if exists editorial_posts_blog_slug_allowed_check,
  drop constraint if exists editorial_posts_scope_slug_key;

-- Keep blog scope constrained while allowing the original blog and OPEN PLAY.
alter table public.editorial_posts
  add constraint editorial_posts_blog_slug_allowed_check
  check (blog_slug in ('el-hilo-rojo', 'open-play'));

alter table public.editorial_posts
  add constraint editorial_posts_body_format_check
  check (body_format in ('plain', 'html'));

alter table public.editorial_posts
  add constraint editorial_posts_section_slug_check
  check (section_slug in (
    'el-hilo-rojo', 'featured', 'art', 'photography', 'cinema', 'music',
    'design', 'history', 'literature', 'science', 'technology', 'sports',
    'culture'
  ));

alter table public.editorial_posts
  add constraint editorial_posts_scope_slug_key
  unique (blog_slug, section_slug, slug);

alter table public.editorial_translations
  drop constraint if exists editorial_translations_body_format_check;

alter table public.editorial_translations
  add constraint editorial_translations_body_format_check
  check (body_format in ('plain', 'html'));

create index if not exists editorial_posts_section_status_idx
  on public.editorial_posts(section_slug, status, updated_at desc);

-- Preserve existing El Hilo Rojo records and explicitly classify them.
update public.editorial_posts
set section_slug = 'el-hilo-rojo'
where blog_slug = 'el-hilo-rojo'
  and section_slug is distinct from 'el-hilo-rojo';

-- RLS policies from editorial-schema.sql remain in force:
-- public can read published posts and approved translations;
-- the authenticated owner retains editorial management access.

commit;
