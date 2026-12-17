# OPEN PLAY — launch readiness checklist

Last updated: 2026-12-02

## Current release preparation
- [x] Create pre-launch backup branch.
- [x] Publish bilingual legal and transparency page (initial project policy; not legal advice).
- [x] Add robots.txt and sitemap.xml.
- [x] Add canonical and social metadata to key pages.
- [x] Standardize canonical URLs, Open Graph URLs, robots.txt and sitemap.xml on https://openplayculture.com/.
- [x] Add an asset-rights register with 41 direct image assets identified so far (homepage, editorial articles and dynamic thumbnails); every entry remains pending verification.
- [ ] Verify every image, thumbnail, illustration, video embed and third-party media item against its exact source record and licence.
- [ ] Obtain written permission or replace any item whose licence/permission cannot be confirmed.
- [ ] Confirm attribution and share-alike obligations for Creative Commons items.
- [x] Add a dedicated privacy/copyright contact email or suitable private contact channel: rolocamelo2028@gmail.com.
- [ ] Have the privacy, terms and copyright wording reviewed for the actual operating model and relevant jurisdictions.
- [ ] Review all external links and confirm they point to legitimate official or institutional destinations.
- [x] Add a public correction and takedown procedure in legal.html, with a contact route and review process.

## Analytics and search tools — not yet connected
- [ ] Create/confirm Google Search Console property for https://openplayculture.com/ and verify ownership.
- [ ] Submit https://openplayculture.com/sitemap.xml.
- [ ] Create Google Analytics 4 property and provide the Measurement ID (G-XXXXXXXXXX).
- [ ] Decide whether to add a consent interface before enabling non-essential analytics, considering intended audience and visitor jurisdictions.
- [ ] Update the privacy policy to name the analytics provider, data collected, purposes, retention and available choices before enabling tracking.
- [ ] Configure Bing Webmaster Tools and submit the sitemap.
- [ ] Run PageSpeed Insights and Lighthouse on the deployed pages.

## Technical and editorial quality gates
- [ ] Verify Spanish and English content is discoverable/indexable, not merely switched by client-side text replacement.
- [ ] Review titles, meta descriptions, canonical URLs, Open Graph and structured data on every indexable page.
- [ ] Validate sitemap URLs and robots.txt on the live GitHub Pages domain.
- [ ] Test mobile, desktop, keyboard-only use, screen readers, contrast, focus, zoom and reduced motion.
- [ ] Test all internal and external links, PWA installation, offline behavior and service-worker updates.
- [ ] Review spelling, factual claims, citations, image credits and source dates in every editorial article.
- [ ] Confirm no third-party content is hosted or reproduced without a verified right to do so.

## Launch decision
Do not announce a full public launch until all mandatory rights, contact, privacy, indexing and accessibility checks above are completed. A green checklist is an operational target, not a legal guarantee or certification.


## Technical review update — 6 December 2026

### Completed in the repository
- [x] Confirmed the custom-domain file contains `openplayculture.com`.
- [x] Confirmed that all 17 published HTML pages have a page title, meta description and canonical URL.
- [x] Added `cinema.html` to the canonical sitemap and removed query-string variants that shared the same canonical reading page.
- [x] Checked local file links across the HTML pages; all referenced local files resolve to repository files.
- [x] Repaired the sports-page footer links to the top of the page by adding a consistent top anchor.
- [x] Confirmed that homepage anchors created dynamically by `discover.js`, `design.js` and `international-culture.js`, and Literature anchors created by `literature-page.js`, have corresponding script-generated sections.
- [x] Added Cinema and Literature pages and their CSS/JavaScript assets to the service-worker shell.
- [x] Updated cache matching so versioned asset URLs can use the current shell cache.
- [x] Removed literal escaped newline characters from `legal.html` and `lecturas.html` that could disrupt HTML parsing.
- [x] GitHub Actions completed successfully for the current technical-audit commit. Check the newest workflow run again after any later code change.

### Still required before a full public launch
- [x] Documented the lead photographs on the nine sports-related pages (including the Millonarios story) with item-level source records and licence notes in `SPORTS-PHOTO-CREDITS-2026-12-06.md`.
- [ ] Complete an item-by-item rights review of every image and media asset across the homepage, Art, Cinema, Literature, Discover and all editorial readings. The rights register and prior audit still contain conditional or unresolved entries; obtain written permission or replace any asset that is not cleared.
- [x] Corrected the outdated AIGA Design Archives address to the current official archive domain after checking the replacement listing.
- [x] Checked a sample of key institutional destinations: RIBA Collections, Louvre Collections, National Gallery, People’s Graphic Design Archive, National Film Board of Canada and BFI Player load their expected resource pages.
- [ ] Verify every remaining external destination and direct media link, including availability and whether the linked item is genuinely free to access.
- [ ] Verify the FormSubmit address by completing its first-message activation email, then test a real submission and confirm manual moderation works. Do not publish a test comment without consent.
- [ ] Verify ownership of the site in Google Search Console and Bing Webmaster Tools, then submit the live sitemap.
- [ ] If Google Analytics 4 is desired, provide the Measurement ID and choose a consent approach first. Update the privacy disclosure before enabling non-essential tracking.
- [ ] Test the live custom domain, HTTPS, mobile and desktop layouts, keyboard navigation, screen readers, zoom, contrast, reduced motion, PWA installation and offline behavior in real browsers.
- [ ] Review English and Spanish indexability, Open Graph metadata and structured data page by page.
- [ ] Obtain a qualified privacy/terms review for the actual operating model and relevant visitor jurisdictions.

### Launch assessment
The repository has a successful main-branch deployment workflow and the core technical corrections above are committed. This does not certify that every external link, image right, browser behavior or live-domain configuration has been independently verified. Treat the site as a pre-launch/beta release until the outstanding rights, form activation, indexing, privacy and hands-on accessibility checks are complete.


## Launch preparation — 11 December 2026

### Changes prepared for review in pull request
- [x] Align the Spanish and English privacy disclosures with the current community implementation: Supabase database and private admin authentication, with Web3Forms used as an additional homepage email-notification channel.
- [x] Explain that comments and reviews remain pending until approved, what approved contributions may display, and how likes/shares use a random browser identifier.
- [x] Update the homepage community form's short privacy notice to describe both Supabase storage and Web3Forms notification.
- [x] Add the public Culture Challenge and Cinema Challenge pages to the XML sitemap.

### Still required — cannot be confirmed from repository code alone
- [ ] Confirm the Supabase project settings, database region, retention/backups, email authentication settings, and the actual administrator UUID/role. Do not publish credentials or UUIDs in this checklist.
- [ ] Test a real public comment and review submission, pending moderation, approval, rejection and public display using a non-sensitive test entry.
- [ ] Confirm Web3Forms delivery and inbox handling with a test submission; ensure the optional email field is handled as disclosed.
- [ ] Confirm the public-facing privacy contact mailbox is monitored and establish a practical process for access/deletion requests.
- [ ] Independently verify the live domain, HTTPS, sitemap response, all listed URLs and search indexing.
- [ ] Complete the outstanding image/media rights audit and replace or remove every item whose reuse rights cannot be established.
- [ ] Complete real-browser mobile/desktop, keyboard, screen-reader, contrast, reduced-motion and PWA/offline testing.
- [ ] Review every external link and editorial citation before broad promotion.

### Release control
These changes are staged for review and have not been merged or deployed. A beta invitation should wait until the database permissions, moderation flow, form delivery, content rights and live-domain checks above are verified.

## Follow-up verification — 12 December 2026

### Prepared in the review branch
- [x] Corrected the community moderation handler to submit the explicit `approved` / `rejected` state value instead of the HTML element reference. The correction is staged in `community-admin.js`; it has not been deployed to the live site.
- [x] Added a clearly labelled RTVC Play documentary link, “El mejor equipo del mundo · Video”, within the Millonarios: Ballet Azul feature in Spanish and English. The link opens the supplied RTVC Play page in a new tab.
- [x] Confirmed the Supabase `community_reviews_status_check` constraint permits `pending`, `approved` and `rejected`; no constraint change is required.
- [x] User reports that the Supabase SQL Editor accepted the table/function grants and moderation policy update.
- [ ] After the corrected dashboard script is deployed, sign out/in and repeat approve/reject tests for both a review and a comment. Confirm approved content appears publicly and rejected content remains hidden.
- [ ] If moderation still fails, inspect the exact current browser error and confirm the signed-in account's UUID is present in `public.community_admins`. Never place credentials or UUIDs in this checklist.

### Release control
All follow-up changes remain in this review branch and PR #42. They are not live until the pull request is merged and the site deployment completes.


## Final rights, privacy and community verification — 17 December 2026

### Completed and checked
- [x] Backed up the legal page, rights register, photo-credit register, rights audit, homepage, Discover script, shared stylesheet, bilingual editorial content and launch checklist before this review.
- [x] Updated the Spanish and English legal-page revision date to 17 December 2026.
- [x] Reconciled the Mississippi John Hurt image against the exact Wikimedia Commons file record and Library of Congress source. Corrected the Spanish and English Blues reading links from the wrong LOC slide (2020731157 / gtfy.01616) to the matching item (2020731153 / gtfy.01612); aligned IMG-006 and documented the correction.
- [x] Added direct image-source links to each Discover-by-topic category thumbnail credit.
- [x] Corrected the homepage John Hurt image alternative text to describe the actual portrait.
- [x] Corrected John Hurt source links on the Music and Explore pages to the matching LOC item 2020731153.
- [x] Added direct source links to the visible image credits for the Explore and Media page photographs.
- [x] Removed the obsolete printing-workshop image assignment from the editorial data and corrected Italian, French, Portuguese and German Marvel-reading credits to match Mitch Rosen's current CC0 comics photograph.
- [x] Corrected the Italian, French, Portuguese and German History-reading image descriptions/credits to match the Leutze painting, and populated the inherited Bauhaus image alt text and credit in all four translations.
- [x] Archived obsolete classroom thumbnail IMG-066 and consolidated duplicate record IMG-070 under IMG-007; the Capitol militia image remains in use on `explorar.html` and is documented there.
- [x] Added current homepage History and Sports photographs to the main rights register as IMG-094 (Leutze / The Met) and IMG-095 (1904 Olympic marathon / Missouri History Museum), matching the visible photo-credit records.
- [x] Verified the optional analytics consent behavior in fresh private-browsing sessions: after acceptance, search-topic and challenge events were recorded; after rejection, the corresponding optional analytics event tables had no new rows during the test window.
- [x] User confirmed that community moderation and its approval/rejection workflow work. Operational community records remain distinct from optional analytics consent.

- [x] Added direct Commons source links to the main Photography and Science page image credits and refreshed sitemap `lastmod` values for the public pages updated on 17 December.
- [x] Added the visual-balance article's *Balancing Stone* photograph by Prytomb to the main rights register as IMG-096 and confirmed its visible CC BY-SA 4.0 attribution/source link.

- [x] Added small, separate source/licence credits and source links to internal page-navigation cards; registered ENIAC, Intel 4004 and fourteen Unsplash images, and replaced four technology logo/portrait thumbnails with original OPEN PLAY artwork.
- [x] Registered the original OPEN PLAY editorial, subject and publication-reference SVG collections as IMG-114, noting that third-party brand names remain the property of their owners and the artwork is not presented as official logos.
- [x] Updated the preliminary copyright/ownership evidence record with a 17 December addendum distinguishing original OPEN PLAY SVG artwork from third-party photographs and brand-reference materials.
### Still open before declaring every asset rights-cleared
- [x] Completed a static inventory of all 33 sitemap pages, all root-level CSS/JavaScript/JSON files and all local image assets; matched current external image references to the rights register and visible credits. The sitemap pages contain no embedded iframe/video/audio players; video and audio are linked to external providers.
- [x] Reviewed current CC BY / CC BY-SA uses: active credits identify creators, sources and licence versions; CC BY no-changes notes and CC BY-SA share-alike terms are present in the relevant records/pages. No source image files were edited; recheck before any future crop, derivative or change of use.
- [x] Documented a conditional 1904 marathon photo term analysis: Canada (former s.6 life+50 if Beals was author, or former s.10 corporate-photo term; both expired before 2012/2023 and are not revived), U.S. (pre-1931 publication) and EU (general life+70 for original photos); retained the MHS “UND” caveat and no-worldwide-clearance limitation.
- [ ] Review the 14 Unsplash thumbnails for recognizable people, logos, trademarks or artworks; the Unsplash copyright licence does not grant rights to those depicted elements.
- [ ] Review territory-specific public-domain status, privacy/publicity rights, trademarks, architecture/artwork rights and any donor restrictions where relevant.
- [ ] Verify remaining external destinations and media links in a live browser, including whether each resource is available and genuinely free to access.
- [ ] Obtain qualified Canadian privacy/copyright advice for the actual operating model and intended visitor jurisdictions; this repository review is not legal advice or a compliance certification.
- [ ] Complete final live-domain, mobile/desktop, keyboard, screen-reader, zoom, contrast, reduced-motion and PWA/offline checks after the latest deployment.

### Release assessment

The static inventory covers all 33 sitemap pages, all root-level CSS/JavaScript/JSON files and all local image assets; it does not independently clear every external destination, dynamic third-party resource or depicted-rights issue. Keep the rights gate open until the remaining Unsplash depicted-rights review, live-browser link checks and qualified legal review are complete. A GitHub commit is not proof that GitHub Pages has finished deploying or that the live site has been visually verified.
