# Shopify Session Change Kit

A short guide and a worksheet for checking whether a drop in Shopify conversion rate is real or is the result of Shopify's new session count from 8 December 2026. The guide explains what changed, which reports moved and which didn't, the fix (filter Session browser activity = Detected on every report you compare), how to compare date ranges fairly, and one sentence you can send to your boss or whoever reads the report. `before-after-check.csv` is a worksheet with three example rows; the conversion rate column is a formula (orders / sessions). The formulas use semicolons for Excel in many locales; if your spreadsheet needs commas, replace them.

Files: `guide.html` (renders to `guide.pdf`), `before-after-check.csv`, `LICENSE`.

## Sources

- Shopify changelog, 8 December 2026: https://changelog.shopify.com/posts/analytics-can-now-count-sessions-that-browser-tracking-misses

## Licence

MIT, copyright Daniel Bello. See `LICENSE`.
