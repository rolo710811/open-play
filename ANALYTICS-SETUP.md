# OPEN PLAY — analytics and search setup

## Installed measurement identifiers
- Google Analytics 4 Measurement ID: `G-Q4X6SD9MKG`
- Google Tag Manager container: `GTM-5L73W97Z`
- Production domain: https://openplayculture.com/

## Consent implementation
The public HTML pages load `privacy-consent.js` and `privacy-consent.css`. Google Analytics 4 and Google Tag Manager are loaded only after the visitor opts in to analytics. The visitor's choice is stored in first-party local storage under `op_privacy_consent_v1`; a persistent Privacy control allows changing the choice. Rejecting analytics leaves Google tags unloaded. Advertising storage, ad user data and ad personalization remain denied.

The site uses a basic opt-in pattern: no Google tag is loaded before analytics consent. The consent interface currently supports English and Spanish. The site's privacy policy describes the actual measurement behavior.

## Google Tag Manager workspace
The website also loads the GTM container after analytics consent. The GA4 Google tag is initialized directly with the Measurement ID above, so do not add a second GA4 page-view tag in GTM or reports may be duplicated. Use the GTM container for future tags only after reviewing their purpose and consent requirements. Keep advertising and personalization tags disabled unless the privacy policy and consent interface are deliberately expanded.

## Verify GA4
1. Open https://analytics.google.com/ and select the OPEN PLAY property.
2. Visit https://openplayculture.com/ in a private/incognito window.
3. Confirm no Google tag requests occur before choosing analytics.
4. Select Accept analytics, then check Realtime and DebugView.
5. Select Privacy and reject analytics; verify subsequent analytics requests stop.
6. Use Google Tag Assistant to verify the GTM container and consent behavior.

## Google Search Console
1. Add the URL-prefix property: https://openplayculture.com/
2. Complete the verification method Google offers for this GitHub Pages setup.
3. Submit https://openplayculture.com/sitemap.xml
4. Monitor indexing, search queries, impressions, clicks, click-through rate and page experience.

## Suggested future events
- `language_switch` (language code only)
- `internal_article_open` (article identifier)
- `outbound_link_click` (destination domain and link category, not personal data)
- `accessibility_setting_change` (setting name only)
- `pwa_install_prompt` / `pwa_install_outcome` where browser support permits

Never send search-box contents, names, email addresses, comments or other personal information as analytics event parameters.

## Other tools
- Bing Webmaster Tools: verify the site and submit the sitemap.
- PageSpeed Insights and Lighthouse: review performance, accessibility, SEO and best practices.
