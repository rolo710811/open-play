# OPEN PLAY — Rights audit

## Current status — 17 December 2026

**Scope:** current main-branch code, all 34 sitemap pages, root-level CSS/JavaScript/JSON, local image assets, visible image-credit logic and the rights register.

- All 14 Unsplash thumbnails in navigation cards have been replaced with original OPEN PLAY SVG artwork. Their former records IMG-099–IMG-112 are archived; no current navigation-card request uses `images.unsplash.com`.
- Current navigation-card image sources are original OPEN PLAY artwork or mapped Commons/Library of Congress assets with source/licence credits. The Technology page now links to the AIGA Design Archives, and the Media page replaces the unverified Documania directory and RT en Español card with RTVE Play Documentales and DW Español.
- The latest code checks confirm that the navigation-card JavaScript parses, the new local sports SVG exists, the service-worker shell cache is version v125, and no Unsplash URL remains in the current navigation-card script.
- **Not yet cleared:** territory-specific rights and depicted-person/property rights for remaining third-party works; the 1904 marathon photograph's source-page “UND” caveat; the Library of Congress “no known restrictions” advisories; full external-link and regional-access testing; Supabase operational settings; qualified legal review; and real-browser accessibility/PWA testing.

The earlier sections below are retained as dated historical audit notes. Where they describe assets or code that were later replaced, the dated 17 December addenda and current rights register take precedence. This document is not legal advice or a rights certification.

## Historical baseline — 2 December 2026


- The register contains 41 data rows, but it is not consistently valid CSV: at least one record contains unquoted commas that shift columns, and the Mississippi John Hurt image is duplicated (IMG-006 / IMG-011).
- The site code contains repeat uses of several images, so the 41 register rows should not be interpreted as 41 unique works.
- Three high-confidence reuse cases were found in official or institutional records: The Met's The Harvesters (Public Domain / Open Access); the Library of Congress Mississippi John Hurt photograph (Rights Advisory: “No known restrictions on publication”); and the Library of Congress photograph of the Capitol militia (Rights Advisory: “No known restrictions on publication”).
- The Tolstoy photograph is marked Public Domain on its Wikimedia Commons file page, with a rationale based on the photographer's death in 1944 and public-domain status in countries with life-plus-80-years-or-less terms. Canada currently has a life-plus-70-year term for general works; this supports public-domain status in Canada, subject to the precise applicable rule and any separate restoration issues.
- The Bauhaus exterior photograph by A. Savin is licensed under the Free Art License (FAL 1.3). It requires attribution and compliance with that licence; the Commons file page asks for the credit “A.Savin, Wikipedia”. Verify the exact credit is visible next to every use.
- The 26 Unsplash CDN image URLs in discover.js are hosted on images.unsplash.com. Unsplash's standard licence permits free commercial and non-commercial use without mandatory attribution, but the individual source pages and any model/property-release issues have not been identified. Keep them conditional until the precise photo pages and subject context are documented.
- Several other assets have no verified item-level licence or reproduction permission and should be held from publication until cleared or replaced.

## Item-level findings

| Asset / work | Finding | Action |
|---|---|---|
| The Harvesters, Pieter Bruegel the Elder, Met object 19.164 | Met object page identifies the painting as Public Domain and says Open Access public-domain images may be used without restriction or fee. The exact CDN image file used on the site was not independently mapped to that object record. | Withheld from the current site until the exact image file is matched to the object record. |
| Mississippi John Hurt, Bernard Gotfryd, LOC item 2020731157 | LOC record gives photographer/date and “No known restrictions on publication”. | May remain with accurate caption and direct LOC item link. Correct the register's duplicated/misaligned entry. |
| The Capitol a barrack / D.C. Militia, John Wood, LOC item 2009631455 | LOC record gives title, photographer/date and “No known restrictions on publication”. | May remain with corrected title, photographer, date and LOC item link. |
| Leo Tolstoy portrait, Prokudin-Gorsky, 1908 | Commons file page identifies photographer, date and Public Domain Mark / public-domain rationale; territorial application requires confirmation. | Withheld pending confirmation of the public-domain position applicable in Canada and intended territories. |
| Bauhaus main building, 2022 | Commons file page indicates a Free Art License, but the site credit conflicts with the audit's recorded attribution and must be reconciled. | Withheld pending verification of the exact creator, file page, attribution and FAL conditions. |
| Leo Matiz portrait from Fundación Leo Matiz | Foundation page identifies the subject and promotes preservation/dissemination, but the page does not itself grant a reuse licence for this specific portrait. | Hold/remove the image until written permission or a specific reuse licence is obtained. A source credit alone is insufficient. |
| Daguerreotype from EPMOO media library | Exact catalogue item, photographer, rights holder and reuse terms not established. | Hold/remove until the catalogue record and terms are verified. |
| Mounted Police Charge, 1896 | Current asset URL is a LOC image service, but the exact LOC catalogue record and its rights advisory were not established in this audit. A third-party mirror describes the work as public domain, which is not sufficient by itself. | Hold until exact LOC item record is identified; otherwise replace. |
| Marvel exhibition photograph | The Commons file page and licence could not be reliably retrieved during this review; visible credit on the homepage card is also unconfirmed. | Hold until exact file page, licence, creator, attribution and share-alike requirements are confirmed. |
| Eta Carinae / Hubble image | NASA's general media policy permits many NASA images but explicitly excludes third-party copyrighted material unless separately cleared. The exact image's complete credit/rights notice was not verified. | Hold until exact NASA/ESA/Hubble source record and credit line are confirmed. |
| LOC World Digital Library image in editorial-content.js | Exact object record and item-specific rights statement not matched to the image URL. | Hold until the catalogue record and rights statement are recorded. |
| Met image DP104401.jpg in editorial-content.js | Exact object page and Open Access status for this particular image were not matched. The museum's general Open Access policy is not enough without confirming this image is marked Public Domain/Open Access. | Hold until exact object record is confirmed. |
| Flickr image 9457838283_7a5a7faac4.jpg | Photographer, original Flickr page and licence were not identified from the CDN URL. | Hold until original Flickr page and licence are confirmed. |
| LOC Comic Art image 02833u_enlarge.jpg | Exact item record and rights statement not established. | Hold until item-level LOC record is found. |
| 26 Unsplash CDN thumbnails in discover.js (IMG-019–IMG-044) | Unsplash standard licence allows commercial and non-commercial use without mandatory attribution; however, exact photo pages and model/property-release context are not in the register. | Withheld from the current deployment. Restore only after recording each individual photo page and checking subject/property context. |

## Additional corrections

1. Add the creator-supplied portrait `images/rolando-camelo.jpg` to the register as user-provided material, with the user's express permission for use on OPEN PLAY.
2. Add the OPEN PLAY SVG icon/logo as original site artwork if it is used on pages or in the PWA.
3. Normalize `rights-register.csv` into valid CSV with every field quoted where necessary. Repair the duplicate/misaligned Mississippi John Hurt record.
4. Ensure every editorial image has a visible credit/caption and a link to the exact source record where practical. A bibliography link elsewhere in an article is not a substitute for an image credit.
5. Do not rely on remote image hosting as evidence of permission. Keep a copy of the source record, licence text or written permission in the project archive.
6. Check image rights separately from the rights to the underlying artwork, architecture, trademarks, identifiable people and private property depicted.

## Sources checked

- The Met, The Harvesters, object 19.164: https://www.metmuseum.org/art/collection/search/435809
- The Met Open Access programme (described on the object page): https://www.metmuseum.org/about-the-met/policies-and-documents/open-access
- Library of Congress, Mississippi John Hurt, item 2020731157: https://www.loc.gov/item/2020731157/
- Library of Congress, The Capitol a barrack, item 2009631455: https://www.loc.gov/pictures/item/2009631455/
- Wikimedia Commons, L.N. Tolstoy Prokudin-Gorsky: https://commons.wikimedia.org/wiki/File:L.N.Tolstoy_Prokudin-Gorsky.jpg
- Wikimedia Commons, Bauhaus main building by A. Savin: https://commons.wikimedia.org/wiki/File:Dessau_asv2022-08_img23_Bauhaus.jpg
- Unsplash License: https://unsplash.com/license
- Unsplash releases and trademarks guidance: https://help.unsplash.com/en/articles/2612329-releases-and-trademarks
- NASA Images and Media Usage Guidelines: https://www.nasa.gov/nasa-brand-center/images-and-media/

## Launch gate

Do not describe the image library as fully rights-cleared yet. The unresolved assets above should be removed/hidden or replaced before launch unless their exact licence or written permission is documented. This audit is a documented review of the current code and records, not a legal guarantee.


## Implementation update — 2026-12-02

The following precautionary changes have now been committed to the safety branch `safety/remove-unverified-images-2026-12-02` (not yet published to the live site):

- Removed the 26 remote Unsplash thumbnails from the “Descubre por temas” cards. The cards now use a neutral OPEN PLAY graphic treatment instead of loading those photos.
- Withheld the Leo Matiz Foundation portrait, The Met Harvesters embed, EPMOO daguerreotype, Mounted Police Charge frame, Marvel exhibition photo and Hubble/NASA image from the homepage. Their editorial text remains.
- Also withheld the Bauhaus building photo in `design.js` because the displayed creator credit conflicted with the rights-register/audit finding, and removed the NASA on The Commons/Flickr image in the technology feature pending item-level verification.
- Withheld the Tolstoy portrait pending confirmation of the public-domain position applicable to Canada and other intended territories.
- Removed unverified image objects from the editorial article data for the EPMOO daguerreotype, Met side chair, LOC Gutenberg Bible image, NASA/Flickr image, LOC comic-art image, Tolstoy portrait and Marvel exhibition photograph. The article renderer omits the image area when no cleared image is present.
- Retained the Mississippi John Hurt photograph (LOC item 2020731157) and the Capitol militia photograph (LOC item 2009631455), with source attribution and links.
- The Leo Matiz biography remains available, but its photograph is temporarily omitted pending written permission or a specific reuse licence.
- Added neutral placeholders and explicit notices where a homepage feature image was withheld.
- Rebuilt `rights-register.csv` as a valid, consistently quoted CSV that preserves each original record in an audit field and adds a clear action/status. The duplicate Mississippi John Hurt entry is marked as consolidated under IMG-006.
- Added entries for the creator-supplied portrait (`images/rolando-camelo.jpg`) and the original OPEN PLAY SVG icon. The portrait is authorized for this site's use by the user; photographer/underlying ownership details are not independently documented, so no broader reuse is assumed.

The changes were merged into `main` on 2026-12-02 (merge commit `412b33ec68d862932351f24b2808bdbec84cf090`). Publication by GitHub Pages has not been visually verified in a live browser; allow the normal deployment cycle and then check the homepage, Discover cards, Design section and affected article pages. The two retained Library of Congress assets still require periodic verification of their item records and visible credits. This update is not a legal guarantee.


## Replacement update — 2026-12-02

The previously withheld visual slots have been filled with original vector illustrations created specifically for OPEN PLAY. No new third-party photographs or artwork have been introduced.

- Replaced the 26 removed Unsplash category thumbnails with eight original subject illustrations (cinema, documentary, family learning, art and culture, science, inclusion, photography and history). Each of the 41 catalogue cards now selects an illustration according to its category.
- Replaced the seven homepage feature placeholders with original illustrations for Leo Matiz (symbolic camera/landscape, not a portrait), art history, photography history, cinema history, comics history (no Marvel characters or logos), Tolstoy/literature (not a portrait), and science.
- Replaced the two design-feature placeholders with original Bauhaus/modernist-geometric and digital-art illustrations. The Bauhaus illustration is an original composition and does not reproduce a historical poster.
- Replaced the missing Leo Matiz page image with an original symbolic illustration and an explicit caption explaining that it is not a historical photograph or portrait.
- Added all 17 original SVG assets to `rights-register.csv` as IMG-047–IMG-063. The 26 original Unsplash records now state that those remote assets have been replaced and are no longer used.
- The existing Mississippi John Hurt and Capitol militia images in the blues article data remain the only externally sourced editorial photographs currently embedded in the article data; they retain their item-specific Library of Congress source links and credits.

These replacement illustrations are original vector artwork for the OPEN PLAY project. They are not photographs, archival records, or depictions of the actual historical individuals mentioned in the articles. Source files are in `images/openplay/subjects/` and `images/openplay/editorial/`. The changes were merged into `main` on 2026-12-02 (merge commit `5a57e3f6067a88383ca45030ba3b678a1583bd95`). Live rendering at the custom domain could not be independently confirmed from this session, so a final browser check is still required. This update records the intended provenance; it does not constitute a legal guarantee.


## Photography restoration update — 2026-12-02

At the user's request, the original vector illustrations were replaced in the visible homepage features, the Design feature cards, the Leo Matiz feature image, and the Discover category thumbnails with photographic images from Wikimedia Commons and the Library of Congress. The Leo Matiz image is explicitly a contextual photograph of a vintage camera, not a portrait of Matiz and not a work by him. The comics feature uses a historical printing-workshop image, not copyrighted Marvel artwork. The Tolstoy feature uses a historical portrait marked public domain by Wikimedia Commons; jurisdiction-specific reuse should still be checked before any separate commercial republication. Photo credits, source pages, and license notes are recorded in `PHOTO-CREDITS-2026-12-02.md` and new entries IMG-064–IMG-075 in `rights-register.csv`. The inclusion thumbnail uses CC BY-SA 4.0 and carries a visible credit. The original SVG files remain in the repository but are no longer referenced by these published page components. This update was committed to a feature branch; live rendering has not yet been independently verified.


## Leo Matiz portrait update — 2026-12-02

The repeated vintage-camera image has been replaced in the homepage featured-person card and Leo Matiz biography with the biographical portrait shown on the Museo Nacional de Colombia's official Leo Matiz page. The source page's terms allow unaltered use for non-commercial personal/cultural websites provided there is no advertising, sponsorship, fee or product sale and the source URL is credited. The image is displayed without cropping or other alteration. The museum page's visible caption does not identify the photographer or date; this limitation is disclosed in the image caption and photo-credit register (IMG-076). If OPEN PLAY adds advertising, sponsorships, paid access or product sales, this use must be re-authorized or the image removed. The old CC0 vintage-camera image remains only in its separate Discover/photography contexts.


## Pre-launch audit corrections — 2026-12-02

- Removed the Leo Tolstoy portrait from the homepage pending jurisdiction-specific rights verification. The accompanying note now explains the temporary removal; no unverified portrait is presented.
- Confirmed that the editorial database currently contains only the Blues article in Spanish and English. The seven other homepage feature links previously pointed to article keys that do not exist. Those calls to action are now clearly marked “Lectura en preparación” rather than sending visitors to broken pages. They must be re-enabled only after the corresponding articles have actually been written and checked.
- Added article-specific canonical, description and Open Graph metadata for the currently published Blues reading. The sitemap now lists that article URL rather than the generic reading shell.
- Updated the privacy policy in Spanish and English to explain that voluntary contributions are processed externally by PayPal.Me and that OPEN PLAY does not directly handle payment details.
- Bumped the service-worker cache version so returning visitors can receive the updated homepage, legal text, sitemap-linked reading metadata and article-link status.
- The Leo Matiz portrait from the Museo Nacional de Colombia remains in use, unaltered and with the source credit. Its use is still conditional on the Museum's non-commercial terms; written clarification is required regarding the site's voluntary donation link. This audit does not claim that permission has been conclusively cleared.
- Analytics, Search Console, Bing Webmaster Tools, external HTTPS/browser checks and hands-on accessibility/device testing remain outstanding. No analytics identifiers were added because none have been supplied or verified.


## Leo Matiz image replacement — 2026-12-02

Removed the Museo Nacional de Colombia biographical portrait from the homepage and Leo Matiz article because the available page did not provide complete photographer/date metadata and the Museum's terms restrict use to non-commercial contexts. Replaced it with *Vintage camera.jpg* by Pr7013 (Wikimedia Commons), dedicated under CC0 1.0. The caption explicitly identifies it as an editorial image of vintage cameras, not a portrait of Leo Matiz. This removes the prior image-specific Museum permission dependency; it does not constitute legal advice or clear any other assets on the site.


## First restored editorial reading — early cinema — 2026-12-02

- Published the bilingual reading “Antes de Hollywood: los primeros pasos del cine” / “Before Hollywood: the first steps of cinema” at `lecturas.html?tema=cinema`.
- Added a credited CC0 1.0 photograph of an antique film projector by Shyamal, sourced from Wikimedia Commons; the image is linked to its file page.
- Updated the article references to current Library of Congress research pages and the British Film Institute's account of early cinema.
- Updated the reading renderer to display section headings, which were previously present in the article data but not rendered on the page.
- Activated the cinema feature card, added the reading URL to the sitemap and incremented the service-worker cache version.


## Editorial reading expansion — 2 December 2026
- Added bilingual editorial readings for James Joyce and *Ulysses*, Vivaldi and *The Four Seasons*, and the history of proportion in art.
- Added credits and licence records for the contextual photographs. The Joyce image is a generic antique-book photograph, not a reproduction of a protected edition.
- Reworked the Leo Matiz profile as an editorial essay in Spanish and English. The generic vintage-camera image is clearly labelled as neither a portrait nor equipment attributed to Matiz; no Matiz photographs are reproduced without verifiable permission.
- Expanded the music feature to use the same horizontal card width as the other featured editorial boxes by aligning its section padding with the site-wide section grid.


## OPEN PLAY Community and image refresh — 2 December 2026
- Replaced the generic old monitor image in the digital-art feature with a contemporary modular data-centre photograph by Tsgrayson, released under CC0 1.0.
- Restored a historical portrait of Leo Tolstoy by Sergei Prokudin-Gorsky (1908), marked Public Domain Mark 1.0 on Wikimedia Commons. Added it to the homepage feature and the Spanish/English editorial article.
- Replaced the “coming soon” Community placeholder with a bilingual comment-submission form, explicit publication consent, spam honeypot, and a public list that renders only moderator-approved comments from community-approved.json.
- Community submissions are sent to OPEN PLAY through FormSubmit for manual review. No submission is automatically published. The privacy policy now explains the external processor, the optional email field, and the publication approval process.


## Targeted rights and attribution review — 17 December 2026

This addendum began as a targeted review and was expanded on 17 December 2026 into a static inventory of all 33 pages listed in `sitemap.xml`, all root-level CSS, JavaScript and JSON files, and all local image assets in the repository. The inventory checked external image references, image-credit rendering and source-register coverage; the 34 sitemap pages contain no embedded iframe, video or audio players, although they do link to external video/audio providers. This is not a live-browser test of every external destination, a review of content after every user interaction, or a legal certification of all third-party rights.

- **Mississippi John Hurt source reconciliation:** the Commons file used by OPEN PLAY identifies Library of Congress item 2020731153 (digital ID gtfy.01612), photographed by Bernard Gotfryd in 1965. The exact LOC record reports “No known restrictions on publication.” The former article URL to item 2020731157 pointed to a different slide (gtfy.01616). Both Spanish and English Blues reading source links and register entry IMG-006 now point to 2020731153. The homepage and recommended-card source links already pointed to the correct record. The LOC advisory is not a blanket public-domain statement; privacy and publicity rights may still apply.
- **Discover image provenance:** each category thumbnail now includes a direct link to its matching Commons file page or institutional object record. The source link is separate from the card's external resource link and opens in a new tab.
- **Retired and consolidated register entries:** IMG-066 (old classroom thumbnail) is archived/not currently used. IMG-070 is a duplicate record for the Capitol militia image, which remains active on `explorar.html`; its canonical rights record is IMG-007. It is no longer used as the Discover History thumbnail, which now uses the Emanuel Leutze / The Met image (IMG-094). The 1904 Olympic marathon homepage image is entered as IMG-095. Historical records are retained rather than deleted.
- **Homepage accessibility text:** the two homepage John Hurt image alt attributes now describe the actual 1965 portrait rather than implying that the subject is performing. The Music and Explore page links to the same portrait now also point to the matching LOC item 2020731153.
- **Explore and Media credits:** visible source links were added for the Explore page's camera, projector, comics, Capitol militia and science images and for the Media page's projector and comics images. The Capitol militia image remains active on `explorar.html`, with its duplicate register row IMG-070 consolidated under IMG-007.
- **Multilingual History and Design images:** the Italian, French, Portuguese and German History readings now correctly credit the Leutze painting actually inherited from the English source; their previous Capitol-militia descriptions were inaccurate. The four Bauhaus translations now include the matching Cethegus image alt text and public-domain dedication credit instead of blank image metadata.
- **Multilingual Marvel reading:** obsolete printing-workshop image assignments were removed; the Italian, French, Portuguese and German reading variants now carry Mitch Rosen's matching *Classic Comics* CC0 1.0 credit, consistent with the image actually displayed.
- **Legal disclosure date:** the Spanish and English policy page now records 17 December 2026 as its update date, matching the current consent and rights documentation review.

- **Design article image record:** the *Balancing Stone* photograph by Prytomb on `design-equilibrio-peso-visual.html` is now recorded as IMG-096. The page displays attribution and a direct CC BY-SA 4.0 source/licence link; any adaptation remains subject to share-alike.
- **Main photography and science pages:** their visible image credits now link directly to the exact Commons source files. The sitemap last-modified dates were aligned with the 17 December content updates for the affected public pages.

- **Original SVG artwork inventory:** the local editorial, subject, science-publication and sports-publication SVG collections are recorded as IMG-114. The brand-reference graphics are custom OPEN PLAY illustrations rather than official logos; the legal page's no-affiliation/trademark notice applies.
- **Current CC BY / CC BY-SA use review:** the active Discover inclusion image, sports-page photographs, visual-balance article image and navigation-card Commons thumbnails were checked against their source records. Current credits identify creators, sources and licence versions; CC BY assets include no-changes notes where applicable, and CC BY-SA uses display the share-alike licence or source record. No third-party image files were edited; responsive sizing/cropping is presentation-only. Recheck before any future crop, derivative or change of use.
- **Internal navigation cards:** the card generator shows a small source/licence credit and a separate source link beneath each externally sourced image. ENIAC and Intel 4004 Commons assets are recorded as IMG-097/098. The fourteen Unsplash thumbnails formerly recorded as IMG-099–IMG-112 were replaced on 17 December 2026 with original OPEN PLAY SVG artwork and archived in the rights register; current navigation-card imagery no longer relies on Unsplash or on rights in people, brands, logos or works depicted in those former thumbnails. The Wikipedia network graphic, Internet Archive logo, Steve Jobs portrait crop and ROS logo also use original OPEN PLAY SVG artwork. Current external navigation-card images map to registered Commons/LOC source records; current local artwork is original OPEN PLAY material.
### Remaining rights limitations

The current photo-credit register and item-level source links document the assets reviewed, but this does not establish universal reuse rights in every territory or for every purpose. CC BY and CC BY-SA assets require ongoing attribution/licence compliance; public-domain findings based on U.S. publication history or a particular country's term must not be generalized worldwide. The Library of Congress “no known restrictions” notices are advisories, not guarantees against privacy, publicity, donor or other rights. A live-browser check of external destinations and dynamic content, plus qualified legal review, remain outstanding before claiming that every media item is cleared. The homepage marathon photograph IMG-095 carries a source-page “UND — Copyright undetermined” note alongside its Public Domain Mark and Missouri History Museum Open Access reference. A documented, conditional term review supports public-domain status in Canada: if Jessie Tarbox Beals was the author, former s.6 life+50 expired at the end of 1992 and the 2022 extension does not revive expired copyright; if a corporation owned the initial negative/plate under former s.10, the 50-years-from-making term expired by the end of 1954 and the 2012 s.59 prevents revival. The MHS record does not identify the initial negative/plate owner. The U.S. rationale is pre-1931 publication; for an original EU photograph, the general life+70 term expired after the recorded 1942 death, subject to country-of-origin and national rules. Other territories may differ; this is not worldwide clearance.


## Unsplash navigation-thumbnail remediation — 17 December 2026

- Replaced all 14 unique Unsplash image URLs in `page-navigation-cards.js` with original OPEN PLAY SVG illustrations for photography, documentary, comics, cinema and sports categories.
- Added `images/openplay/subjects/sports.svg` as original OPEN PLAY artwork for sports navigation cards.
- Archived former Unsplash entries IMG-099–IMG-112 in `rights-register.csv`; original URLs remain only as historical provenance. Current navigation cards no longer request images from `images.unsplash.com`.
- Retained the existing visible credit behavior: original local SVG artwork is labelled “OPEN PLAY · original artwork”; registered external Commons/LOC assets continue to show their source/licence links.
- This resolves the specific 14-thumbnail depicted-rights issue for current navigation cards. It does not clear unrelated historical assets, territory-specific rights, or third-party materials elsewhere on the site.


## External resource destination correction — 17 December 2026

- The Technology page now links directly to the AIGA Design Archives at `https://designarchives.org/` rather than the generic AIGA homepage. The archive destination is identified in current search results as the AIGA Design Archives and describes its public searchable collections. The change is backed up under `backups/pre-20261217-aiga-archive-link/technology.html`.
- Sampled live institutional destinations: The Met object 97.34 page confirms the Leutze work, artist, date and Public Domain status; Wikimedia Commons' Old film projector file page identifies Shyamal and CC0 1.0; the National Gallery collection overview states its paintings collection is free to visit; BFI Player's `/free` page lists a dedicated free-film section. Automated access to the Library of Congress page was unavailable in this browser check, so that destination remains unconfirmed here.
- This is a targeted live sample, not a full external-link crawl. Subscription, rental, region-locked and registration requirements must be checked per linked resource; do not imply that every item on a provider platform is free.


## Page metadata audit — 17 December 2026

- Reviewed the homepage plus all 33 non-homepage URLs in the XML sitemap (34 public URLs total). Each page has a title, meta description, canonical URL, Open Graph title/description/type/site name/URL and a Twitter summary card.
- Added missing Open Graph/Twitter metadata to the previously incomplete challenge, cinema, literature, sports, culture, technology, media and editorial pages. Backups are stored under `backups/pre-20261217-open-graph/`.
- Refreshed every sitemap URL's `lastmod` date to 17 December 2026 to reflect the current page metadata audit and updates.
- This is a source-code metadata audit; actual search indexing, social-platform rendering and live sitemap retrieval still require external verification.


## Indexability and internal-link corrections — 17 December 2026

- Added direct internal links from the homepage and Explore navigation to `technology.html` and the editorial readings hub. The former generic “Technology and science” link incorrectly pointed only to `science.html`; it now points to the dedicated Technology page, with a separate Science link.
- Linked `design-equilibrio-peso-visual.html` from the Design hub as a related editorial reading, resolving its lack of an internal entry point.
- Added a semantic static H1 and a meaningful loading fallback to `lecturas.html`. The full reading is still rendered by `lecturas.js`; a JavaScript-rendered crawl is required to assess the actual article body and its language-specific canonical behavior.
- The Pepe Buenahora page is an explicit “coming soon” placeholder, not a published article. It now carries `noindex,follow` and has been removed from the XML sitemap until substantive content is ready.


## Technical SEO and backend security review — 17 December 2026

### Technical SEO crawl

- OpenSEO crawled 43/43 discovered URLs in the first non-JavaScript domain crawl. All returned HTTP 200; no missing image alt text or broken internal-link/server-error issues were reported.
- That crawl found a thin upcoming author placeholder and a JavaScript-rendered editorial reading index. The author placeholder was deliberately set to `noindex,follow` and removed from the sitemap. The readings hub received a static H1 and a no-JavaScript index of eight topics. A second crawl is underway after these changes; its results must be read before closing SEO review.
- Multiple H1 warnings on Cinema, Legal, Leo Matiz and Sports Archive reflect paired Spanish/English headings in source; test both language states and screen-reader visibility before altering the structure.
- Canonicalization of `index.html` to `/` and topic-query URLs to `lecturas.html` is intentional for the hub, but `lecturas.js` rewrites the canonical to the query URL after rendering. This needs correction or a clear separate-page strategy before enabling JavaScript-rendered indexing.
- Google Search Console showed the homepage and several major subject pages indexed. Legal, Discover/Explore, Cinema Challenge, Literature and several sports pages were unknown or discovered but not indexed at the time checked. Search Console data for 17 Nov–14 Dec 2026 showed only 2 impressions, 0 clicks and one query (“open play”) at average position 7.5: an early, very small baseline.

### Supabase security

- The One Play Culture Supabase project is active and healthy. Revoked EXECUTE on `public.open_play_is_admin()` from `anon` and `PUBLIC`. SQL verification confirms anonymous callers can no longer execute it. Authenticated execution remains because RLS policies for community moderation and admin-only reads depend on it.
- `public.editorial_is_owner()` remains executable by `authenticated`; it returns only whether the current user is the editorial owner and is used by owner-scoped RLS policies. Review it with the editorial ownership workflow before restricting it.
- Supabase flags leaked-password protection as disabled. Current Supabase documentation states this feature is available on Pro and above only; the project is in a Free-plan organization, so the setting cannot be enabled without a paid-plan change. This is a plan limitation, not an unconfigured Free-plan setting. Protect the owner/admin account with a unique long password and authenticator-app MFA; do not upgrade solely for this feature without reviewing the cost and need.
- Multiple permissive RLS policies are performance advisories, not evidence of public data exposure. Preserve working moderation behavior; consolidate only after testing policy equivalence. Five foreign-key indexes and four unused indexes were noted; no change without workload evidence.
- The Supabase organization is on the Free plan. Supabase documentation states Free projects do not receive automatic daily database backups; export the database off-site before launch and back up Storage objects separately. No database backup was created in this review.

This is a verified findings log, not a security certification or legal opinion.


## Editorial index and sitemap recovery — 17 December 2026

- Promoted the full static editorial index into the visible initial HTML of `lecturas.html`, rather than keeping it only in a `noscript` block. It includes excerpts from all eight original Spanish readings and direct links to their topic URLs. The article renderer continues to replace this index with the selected full reading and sets a topic-specific canonical URL when JavaScript is available. This supports both non-JavaScript crawlers and users while retaining the full article experience.
- Rebuilt `sitemap.xml` from the preserved pre-change copy after detecting that a prior text replacement had accidentally reduced it to one URL. The restored sitemap contains 40 URLs, includes all eight editorial topic URLs, excludes the unpublished Pepe Buenahora placeholder and the generic Lecturas alias, and has `lastmod=2026-12-17` for every entry. The reduced sitemap was archived before restoration.
- Confirmed `robots.txt` allows crawling and points to `https://openplayculture.com/sitemap.xml`.
- The previous crawl was run during deployment and saw mixed cached content; a fresh crawl is running after the successful GitHub Pages deployment. Do not treat the in-progress crawl as a final pass.
- Google Search Console URL inspection currently reports the homepage, Technology, Design's visual-balance article and Culture Challenge as submitted/indexed. The new topic-specific Lecturas URLs are not yet known to Google; the updated sitemap and static topic links should give Google a discovery path, but indexing is not guaranteed or immediate. The Legal page was previously discovered but not indexed.
- A JavaScript-rendered crawl was not run because the OpenSEO tool reported that the available credits were insufficient for its $0.07 cost. No credits were purchased.


## Post-deployment crawl result — 17 December 2026

- After the visible static Lecturas index and 40-URL sitemap were deployed, OpenSEO completed a fresh non-JavaScript crawl of 42 discovered URLs.
- All 42 URLs returned successful HTTP responses. The crawl reported no missing image alt text, no missing page titles or meta descriptions, and no remaining thin-content warnings. The Lecturas pages now each expose approximately 1,331 words of static content to the crawler.
- Four multiple-H1 warnings remain on Cinema, Legal, Leo Matiz and Sports Archive. Inspection of source confirms these are bilingual headings inside paired language panels; the inactive language panel carries the `hidden` attribute. Only one language heading is visible at a time. This is a source-level crawler warning rather than two simultaneously visible page titles.
- Nine canonicalization notices remain informational: `index.html` correctly canonicalizes to the homepage root, and the eight editorial topic URLs show the static hub canonical in a non-JavaScript crawl. The page's JavaScript renderer changes the canonical to the selected topic URL; the OpenSEO JavaScript-rendered crawl could not be run because the account lacked the required $0.07 credits. The eight topic URLs are present in the sitemap but Google Search Console currently reports them as unknown to Google. Monitor discovery and indexing after sitemap processing.
- Google Search Console confirms the homepage, Technology, the visual-balance Design article and Culture Challenge are indexed. Legal remains discovered but not indexed at the time checked. This does not indicate a server error.


## RLS policy verification — 17 December 2026

- SQL inspection confirms row-level security is enabled on all 12 public application tables in this Supabase project.
- Public comment/review policies allow anonymous and authenticated visitors to read only approved entries and submit new entries only with `status='pending'` and no moderation metadata. Admin-only management policies require `open_play_is_admin()` and are scoped to authenticated users.
- A read-only query executed under the `anon` database role returned only the currently public rows (4 community comments, 1 review, 0 editorial comments and 0 editorial-post comments); pending records were not exposed by the public SELECT policies.
- The `open_play_is_admin()` function is no longer executable by `anon` or `PUBLIC`; authenticated execution remains required to evaluate admin RLS policies. Both admin/owner helper functions are SECURITY DEFINER and use an empty search_path with fully qualified table names; Supabase's generic linter still warns about authenticated execution, but their current behavior is limited to checking the caller's own UID and avoids RLS recursion. Do not revoke authenticated EXECUTE without redesigning and testing the policies.


## Supabase plan limitation confirmation — 17 December 2026

- Current Supabase password-security documentation explicitly limits leaked-password protection to the Pro plan and above. The One Play Culture organization is on Free. The prior checklist item to enable this toggle was therefore not actionable on the current plan and has been corrected. The site owner/admin account should use a unique long password and authenticator-app MFA. No plan upgrade or recurring cost was initiated.


## PWA cache refresh — 17 December 2026

- Increased the service-worker shell cache from `open-play-shell-v125` to `open-play-shell-v126` after the final editorial index and sitemap updates. The previous worker is backed up. All 73 shell references resolve to repository files, and the service-worker script parses successfully.


## Legacy rights-register flags — repository-wide exact-string check — 17 December 2026

- The six remaining `REVIEW REQUIRED` entries in `rights-register.csv` (IMG-001–IMG-005 and IMG-009) all identify legacy, replaced or not-found image references. Exact-string GitHub code searches for each old source/file identifier returned zero matches in the current repository. IMG-005 is replaced by the current CC0 Marvel image record IMG-083; the other five are documented as absent from the current reviewed pages/assets. Keep these records for provenance and do not reuse the old files. This check does not grant rights to any unrelated current third-party asset.


## Deployment verification boundary — 17 December 2026

- GitHub Pages workflow run #3270 completed successfully: build and deploy jobs both passed for commit `8a88a378367e`.
- The repository sitemap has 40 valid-looking URL entries, each with a current `lastmod`, and `robots.txt` references it. The deployment succeeded, but the available external browser fetch did not return the live sitemap/page response, so direct public-URL retrieval was not independently confirmed by this review. Check `https://openplayculture.com/sitemap.xml` in a normal browser after deployment and confirm it returns the 40-entry XML file.
