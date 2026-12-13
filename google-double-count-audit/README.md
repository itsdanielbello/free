# Google Double-Count Audit

A 3-page PDF guide (rendered from `guide.html`) with three checks that show whether Google counts one Shopify order twice: the Google Ads conversion actions, the Shopify tracking sources, and a single test order. It covers how to fix it, and what GA4's 11 Dec multi-source event deduplication does and does not fix. It links to the blog post at itsdanielbello.com/blog/shopify-google-ads-double-counting-conversions/ and the checker at itsdanielbello.com/tools/double-counting-checker/.

Comment keyword: DEDUPE

## Sources

- Daniel Bello's scan of 104 Shopify stores (28 Oct): 46% had two Google tracking entries registered. Registered means double counting is possible, not proven.
- Google, "What's new in Google Analytics", 11 Dec 2026, "Multi-source event deduplication".
- PPC Land, 12 Dec 2026, coverage of the same change.
- Google help page "About improving measurement for purchase events" (still labelled Beta; the API route is allowlist-only).
