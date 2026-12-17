# OPEN PLAY — launch readiness checklist

Last updated: 2026-12-17

## Current release preparation
- [x] Create pre-launch backup branch.
- [x] Publish bilingual legal and transparency page (initial project policy; not legal advice).
- [x] Add robots.txt and sitemap.xml.
- [x] Add canonical and social metadata to key pages.
- [x] Standardize canonical URLs, Open Graph URLs, robots.txt and sitemap.xml on https://openplayculture.com/.
- [x] Maintain an asset-rights register with 111 records, including active assets, archived replacements and grouped original OPEN PLAY artwork; status and source notes are recorded per entry.
- [x] Complete the static inventory of all 34 sitemap pages, root-level CSS/JavaScript/JSON files and local image assets; current external image references are matched to visible credits and rights-register records.
- [x] Replace all 14 Unsplash navigation-card thumbnails with original OPEN PLAY SVG artwork; archive the former image records IMG-099–IMG-112 while retaining their provenance. No current navigation-card image depends on the Unsplash licence or depicted third-party rights.
- [x] Review current CC BY / CC BY-SA attribution, source and share-alike obligations; recheck before any future crop, derivative or change of use.
- [x] Search current repository URLs for `wikipedia.org` and `disney.com`; no such references were found.
- [x] Confirm the public privacy/copyright contact email `contact@openplayculture.com`; forwarding to the user's Gmail inbox has been tested.
- [x] Update bilingual privacy, consent, copyright and correction/takedown disclosures.
- [ ] Obtain qualified legal review for the actual operating model and relevant visitor jurisdictions.
- [ ] Review all external links and confirm they point to legitimate official or institutional destinations.
- [x] Add a public correction and takedown procedure in legal.html, with a contact route and review process.

## Analytics and search tools — configured / final checks
- [x] User confirmed Google Search Console property setup and ownership verification; account status is not independently accessible from the repository.
- [x] User confirmed sitemap submission in Search Console; `robots.txt` also references the current sitemap.
- [x] GA4 is configured in `privacy-consent.js`; the Measurement ID is present in the repository.
- [x] Implement optional-analytics consent controls and verify both acceptance and rejection in fresh private-browsing sessions.
- [x] Update the bilingual privacy page to describe GA4 and Supabase optional analytics, data categories, purposes and consent choices.
- [ ] Optional: configure Bing Webmaster Tools and submit the sitemap if broader search-engine coverage is desired.
- [x] Complete PageSpeed Insights and Lighthouse performance review and optimization; no further performance changes are currently planned.

## Technical and editorial quality gates
- [ ] Verify Spanish and English content is discoverable/indexable, not merely switched by client-side text replacement.
- [x] Reviewed titles, meta descriptions, canonical URLs and Open Graph/Twitter metadata on all indexable pages. Continue monitoring Google rendering and the topic-specific canonical URLs in Lecturas.
- [x] Rebuilt the sitemap from the preserved pre-change copy, removed the unfinished author placeholder, added eight distinct editorial topic URLs, refreshed all 40 `lastmod` dates, and confirmed `robots.txt` points to `https://openplayculture.com/sitemap.xml`. Live recrawl is in progress.
- [ ] Test mobile, desktop, keyboard-only use, screen readers, contrast, focus, zoom and reduced motion.
- [ ] Test all internal and external links, PWA installation, offline behavior and service-worker updates.
- [ ] Review spelling, factual claims, citations, image credits and source dates in every editorial article.
- [ ] Confirm no third-party content is hosted or reproduced without a verified right to do so.

## Launch decision
Do not announce a full public launch until all mandatory rights, contact, privacy, indexing and accessibility checks above are completed. A green checklist is an operational target, not a legal guarantee or certification.


## Technical review update — 6 December 2026

### Completed in the repository
- [x] Replaced the unverified third-party Documania TV directory with the official RTVE Play documentaries catalogue, and replaced RT en Español with DW Español as a more appropriate public-service media reference. Both cards now disclose that availability may vary by region.
- [x] Corrected the Technology page to link directly to the current AIGA Design Archives at `https://designarchives.org/`, replacing the generic AIGA homepage destination.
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
- [x] Complete the static source inventory and current CC attribution review.
- [ ] Resolve the remaining Unsplash depicted-rights questions and any conditional source/territorial rights before claiming every asset is cleared.
- [x] Corrected the outdated AIGA Design Archives address to the current official archive domain after checking the replacement listing.
- [x] Checked a sample of key institutional destinations: RIBA Collections, Louvre Collections, National Gallery, People’s Graphic Design Archive, National Film Board of Canada and BFI Player load their expected resource pages.
- [ ] Verify every remaining external destination and direct media link, including availability and whether the linked item is genuinely free to access.
- [x] Verify the current community path: comments and reviews are stored in Supabase as pending; Web3Forms sends notification emails; the public mailbox forwarding and manual moderation flow have been tested.
- [x] User confirmed Google Search Console setup and sitemap submission.
- [ ] Optional: verify Bing Webmaster Tools if desired.
- [x] Configure GA4 with optional-analytics consent; the user tested both acceptance and rejection.
- [ ] Test the live custom domain, HTTPS, mobile and desktop layouts, keyboard navigation, screen readers, zoom, contrast, reduced motion, PWA installation and offline behavior in real browsers.
- [ ] Review English and Spanish indexability, Open Graph metadata and structured data page by page.
- [ ] Obtain a qualified privacy/terms review for the actual operating model and relevant visitor jurisdictions.

### Launch assessment
The repository's main-branch deployment workflow has completed successfully for the reviewed release. This does not certify that every external link, image right, browser behavior or live-domain configuration has been independently verified. Treat the site as pre-launch/beta until the remaining depicted-rights, indexing, qualified privacy review and hands-on accessibility checks are complete.


## Launch preparation — 11 December 2026

### Changes merged to main via PR #42 on 12 December 2026
- [x] Align the Spanish and English privacy disclosures with the current community implementation: Supabase database and private admin authentication, with Web3Forms used as an additional homepage email-notification channel.
- [x] Explain that comments and reviews remain pending until approved, what approved contributions may display, and how likes/shares use a random browser identifier.
- [x] Update the homepage community form's short privacy notice to describe both Supabase storage and Web3Forms notification.
- [x] Add the public Culture Challenge and Cinema Challenge pages to the XML sitemap.

### Still required — cannot be confirmed from repository code alone
- [x] Confirmed the private admin authentication and moderation flow functionally.
- [ ] Review Supabase region, backup/retention and email-auth settings in the Supabase dashboard; never publish credentials or administrator UUIDs.
- [x] Test public comment and review submissions, pending moderation, approval, rejection and public display; user confirmed the complete workflow works.
- [x] Confirm Web3Forms notification delivery and domain-mailbox forwarding; the optional email field remains private and is not displayed publicly.
- [ ] Confirm ongoing monitoring of `contact@openplayculture.com` and document the practical process for access/deletion requests.
- [ ] Independently verify the live domain, HTTPS, sitemap response, all listed URLs and search indexing.
- [ ] Complete the outstanding image/media rights audit and replace or remove every item whose reuse rights cannot be established.
- [ ] Complete real-browser mobile/desktop, keyboard, screen-reader, contrast, reduced-motion and PWA/offline testing.
- [ ] Review every external link and editorial citation before broad promotion.

### Release control
PR #42 was merged into `main` on 12 December 2026. The moderation correction is in the main branch and the user has confirmed that approval/rejection works. Remaining 17 December rights and privacy updates are also committed to `main`; deployment status is tracked by the latest GitHub Pages workflow.

## Follow-up verification — 12 December 2026

### Merged to main via PR #42 on 12 December 2026
- [x] Corrected the community moderation handler to submit the explicit `approved` / `rejected` state value; the correction was merged to `main` in PR #42.
- [x] Added a clearly labelled RTVC Play documentary link, “El mejor equipo del mundo · Video”, within the Millonarios: Ballet Azul feature in Spanish and English. The link opens the supplied RTVC Play page in a new tab.
- [x] Confirmed the Supabase `community_reviews_status_check` constraint permits `pending`, `approved` and `rejected`; no constraint change is required.
- [x] User reports that the Supabase SQL Editor accepted the table/function grants and moderation policy update.
- [x] User confirmed the deployed private panel can approve and reject both reviews and comments; approved content appears publicly and rejected content remains hidden.
- [x] No outstanding moderation error has been reported. Keep administrator credentials and UUIDs private; never store them in this checklist.

### Release control
PR #42 is merged into `main`; the moderation and community changes are confirmed working. Later rights/privacy corrections are tracked in the 17 December section.


## Final rights, privacy and community verification — 17 December 2026

### Completed and checked
- [x] Added internal navigation links to Technology and Editorial Readings, linked the visual-balance article from the Design hub, and gave the readings page a static semantic H1 fallback for crawlers that do not execute its article renderer.
- [x] Marked the upcoming Pepe Buenahora placeholder `noindex,follow` and removed it from the XML sitemap until it contains substantive editorial content.
- [x] Added Open Graph and Twitter summary metadata to every one of the 34 sitemap pages after the page-by-page metadata review; each page retains its canonical URL and meta description.
- [x] Replaced one Documania TV card with RTVE Play Documentales, removed a second duplicate Documania directory card, and replaced RT en Español with DW Español; regional-availability caveats are displayed.
- [x] Replaced the generic AIGA homepage destination with the AIGA Design Archives destination.- [x] Backed up the legal page, rights register, photo-credit register, rights audit, homepage, Discover script, shared stylesheet, bilingual editorial content and launch checklist before this review.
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

- [x] Added small, separate source/licence credits and source links to internal page-navigation cards; registered ENIAC and Intel 4004, archived the 14 replaced Unsplash thumbnails (IMG-099–IMG-112), and replaced four technology logo/portrait thumbnails with original OPEN PLAY artwork.
- [x] Registered the original OPEN PLAY editorial, subject and publication-reference SVG collections as IMG-114, noting that third-party brand names remain the property of their owners and the artwork is not presented as official logos.
- [x] Updated the preliminary copyright/ownership evidence record with a 17 December addendum distinguishing original OPEN PLAY SVG artwork from third-party photographs and brand-reference materials.
### Still open before declaring every asset rights-cleared
- [x] Completed a static inventory of all 34 sitemap pages, all root-level CSS/JavaScript/JSON files and all local image assets; matched current external image references to the rights register and visible credits. The sitemap pages contain no embedded iframe/video/audio players; video and audio are linked to external providers.
- [x] Reviewed current CC BY / CC BY-SA uses: active credits identify creators, sources and licence versions; CC BY no-changes notes and CC BY-SA share-alike terms are present in the relevant records/pages. No source image files were edited; recheck before any future crop, derivative or change of use.
- [x] Documented a conditional 1904 marathon photo term analysis: Canada (former s.6 life+50 if Beals was author, or former s.10 corporate-photo term; both expired before 2012/2023 and are not revived), U.S. (pre-1931 publication) and EU (general life+70 for original photos); retained the MHS “UND” caveat and no-worldwide-clearance limitation.
- [x] Replaced the 14 Unsplash navigation thumbnails with original OPEN PLAY SVG artwork and archived their provenance records. The former thumbnails are no longer used in navigation cards; unrelated third-party assets remain subject to individual rights review.
- [ ] Review territory-specific public-domain status, privacy/publicity rights, trademarks, architecture/artwork rights and any donor restrictions where relevant.
- [ ] Verify remaining external destinations and media links in a live browser, including whether each resource is available and genuinely free to access.
- [ ] Obtain qualified Canadian privacy/copyright advice for the actual operating model and intended visitor jurisdictions; this repository review is not legal advice or a compliance certification.
- [ ] Complete final live-domain, mobile/desktop, keyboard, screen-reader, zoom, contrast, reduced-motion and PWA/offline checks after the latest deployment.

### Release assessment

The static inventory covers all 34 sitemap pages, all root-level CSS/JavaScript/JSON files and all local image assets; it does not independently clear every external destination, dynamic third-party resource or depicted-rights issue. Keep the rights gate open until the remaining Unsplash depicted-rights review, live-browser link checks and qualified legal review are complete. A GitHub commit is not proof that GitHub Pages has finished deploying or that the live site has been visually verified.


### Remaining launch gates (verified 17 December 2026)

- [x] Completed the post-deployment OpenSEO crawl: 42 URLs crawled, all HTTP responses successful, no missing image alt text, no missing titles/descriptions and no thin-content warnings. Four multiple-H1 warnings are caused by the two language-specific headings in inactive hidden panels on Cinema, Legal, Leo Matiz and Sports Archive; only one panel is visible at a time. Eight editorial topic URLs are in the sitemap, but Google Search Console still reports them as unknown pending discovery. The crawler's non-JavaScript canonical check sees the static hub URL; the page script sets a topic-specific canonical after rendering, which still needs a JavaScript-rendered verification.
- [ ] Secure the owner/admin Supabase account with a unique long password and authenticator-app MFA. Supabase's leaked-password protection is Pro-plan-only; the current Free plan cannot enable it, so this is a documented plan limitation rather than a failed configuration.
- [ ] Export a full off-site Supabase database backup and separately back up Storage objects; verify restore procedure. The current Supabase organization is Free tier and does not have automatic daily database backups.
- [x] Reviewed the SECURITY DEFINER helper functions, all 12 public-table RLS configurations and the moderation policies. Anonymous callers cannot execute the admin helper; public visitors can read only approved comments/reviews and submit only pending entries. Authenticated EXECUTE remains necessary for owner/admin RLS checks and avoids recursive policies. No risky policy consolidation was made because the existing approval/rejection flow is confirmed working.
- [ ] Complete real-browser keyboard/screen-reader/mobile checks, consent behavior, install/PWA checks, and external-link regional availability before declaring public launch.


### Additional remediation — 17 December 2026

- [x] Replaced the editorial page's short JavaScript-only placeholder with a visible static HTML index containing excerpts from all eight original readings. `lecturas.js` continues to render the selected full article and sets its topic-specific canonical URL when JavaScript is available. The static index also remains useful when JavaScript is disabled.
- [x] Restored the XML sitemap from `backups/pre-20261217-final-public-credit-links/sitemap.xml` after detecting an accidental one-entry reduction. The current sitemap has 40 URLs: 8 distinct editorial topic URLs, no unfinished Pepe Buenahora placeholder, and a `lastmod` value on every entry. A copy of the reduced sitemap is preserved under `backups/pre-20261217-broken-sitemap-recovery/`.
- [x] Confirmed `robots.txt` allows crawling and references the correct sitemap URL.
- [x] Checked JavaScript syntax for the main navigation, responsive behavior, consent, editorial data/renderer, sports language, Cinema, Leo Matiz and app scripts; all parsed successfully.


- [x] Bumped the service-worker shell cache from v125 to v126 so the final editorial-index and sitemap-related site changes are picked up by returning PWA users; backed up the prior worker.
