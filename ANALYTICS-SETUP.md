# OPEN PLAY — analytics and search setup

No analytics tracking has been added to the site in this preparation phase. The production domain is https://openplayculture.com/; use this domain for Search Console, GA4 and Bing Webmaster Tools.

## Google Search Console
1. Sign in to Google Search Console with the Google account that will own the site property.
2. Add the URL-prefix property: https://openplayculture.com/
3. Complete the verification method Google offers for this GitHub Pages setup.
4. After verification, submit: https://openplayculture.com/sitemap.xml
5. Monitor indexing, search queries, impressions, clicks, click-through rate and page experience.

## Google Analytics 4
1. Create a GA4 property and a Web data stream for https://openplayculture.com/
2. Copy the Measurement ID (format G-XXXXXXXXXX).
3. Do not publish the ID in a public issue or message if you prefer to keep it private; provide it directly when requesting integration.
4. Before adding the tracking code, decide on the privacy/consent approach for visitors in Canada and other intended jurisdictions.
5. Update legal.html and the privacy disclosures to describe actual data collection and controls before enabling the tag.
6. After implementation, test page_view and key events in GA4 Realtime/DebugView.

## Suggested events after consent and implementation
- page_view
- language_switch (es/en)
- internal_article_open (article identifier)
- outbound_link_click (destination domain and link category, not personal data)
- accessibility_setting_change (setting name only)
- pwa_install_prompt / pwa_install_outcome where browser support permits

Avoid collecting search box contents, names, email addresses or other personal information as analytics event parameters.

## Other tools
- Bing Webmaster Tools: verify the site and submit the same sitemap.
- PageSpeed Insights: test the homepage and editorial pages on mobile and desktop.
- Lighthouse: review performance, accessibility, SEO and best practices.
- Search Console and analytics reports are not substitutes for rights, privacy or accessibility audits.
