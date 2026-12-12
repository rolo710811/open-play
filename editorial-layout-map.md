# OPEN PLAY · Editorial Studio presentation map

This map is the integration contract for publishing CMS-managed editorial content into the existing section pages. It deliberately avoids a shared visual card template.

## Verified native presentation patterns

| Section | Existing presentation | Integration rule |
|---|---|---|
| Art | `.featured-person-card.editorial-feature-card` with `.featured-person-image` and `.featured-person-copy` | Reuse the existing card structure and site stylesheet. Keep image, eyebrow, title, role/deck, body and original CTA/credit where applicable. |
| Photography | `.featured-person-card.editorial-feature-card`; section also has `.photography-curation-note` | Reuse the featured-person card. Do not turn the curation note or photographer directory into article cards. |
| Music | `.featured-person-card.music-feature-card` | Preserve the music-specific class and featured-person structure. |
| History | `.featured-person-card.editorial-feature-card`; introductory topics use `.history-intro-grid` / `.history-theme` | Editorial notes use the featured-person card; never render as history-topic navigation tiles. |
| Science | `.featured-person-card.editorial-feature-card`; magazine/resource cards have their own layout | Editorial notes use the featured-person card; do not reuse magazine/resource card styling. |
| Cinema | Existing page uses its own cinema sections, tables and `.nomination-feature` blocks; language panels are handled by `cinema-page.js` | Requires a cinema-specific article adapter. Do not force the featured-person card or generic feed into this page. |
| Design | `design.js` dynamically builds `.section.dark-section.curated-design` and design-branch/resource structures | Requires a design-specific adapter that respects the generated page structure. Do not inject into the static HTML before the script builds its sections. |
| Technology | `.tech-feature-band`, `.tech-note`, `.tech-card`, `.tech-era` | Requires a technology-specific adapter; preserve the dark technology palette and existing typography. |
| Literature | `literature-page.js` dynamically builds `#literature-content`; curated resources use `.op-curated-section` / `.op-curated-card` | Requires a literature-specific integration point after the literature renderer initializes. Do not append to the book/genre grid as if it were a book. |
| Sports | `sports.html` has its own hub and specialist publication presentation; long-form sport articles use `sports-editorial.js` data and article-specific classes | Requires a sports-specific adapter. Do not treat publication/resource cards as editorial articles. |
| Featured / Culture | No single native article pattern has yet been verified for CMS injection | Keep disabled until their actual home-page/card structure is mapped. |

## Editorial content rules

1. The CMS stores article content and editorial metadata; the section renderer owns presentation.
2. Section selection determines the native adapter. Authors should not need to choose CSS classes.
3. Preserve semantic article parts separately where possible: eyebrow/category, title, deck, rich body, cover image/alt, image credit, source links, CTA label/URL.
4. Existing static articles must not be imported by reconstructing only their paragraphs. Their image, credit, CTA, source links, section headings, and language variants must be mapped first.
5. No static section content is removed or replaced until its CMS equivalent has been verified in all supported languages and at desktop/mobile sizes.
6. No page should load the generic `editorial-section-public.css` feed. This file is not part of the presentation contract.
7. El Hilo Rojo remains a separate blog presentation and must continue to work as before.

## Current safety state

- The public renderer intentionally does nothing until a section-specific mount point exists.
- The legacy bulk importer remains disabled until each article's presentation metadata can be preserved.
- The work is on `editorial-studio-expansion-2026-12-12`; do not merge or deploy without explicit approval.
- The Supabase migration has not been executed and must be reviewed against the live database before use.
