# Ad Link Checker

Paste your ad URLs and catch tracking mistakes before the campaign goes live.

Open `index.html` in a browser. Paste one URL per line and press **Check URLs**. Each URL gets a verdict (Ready, Check, or Fix before launch), a plain-language list of what is wrong, and a cleaned URL with a copy button. There is also a button to copy every cleaned URL at once.

Everything runs in your browser. The tool only parses the text you paste: it makes no network requests, sends nothing anywhere, and has no forms that post. A Content-Security-Policy in the page enforces that.

## What it checks

Errors (fix before launch):

- Missing `utm_source`, `utm_medium` or `utm_campaign`. GA4 needs source and medium to attribute a campaign, and campaign names the campaign.
- Mixed case in UTM values. GA4 treats `Facebook` and `facebook` as different values.
- Spaces or unencoded characters, and malformed percent-encoding.
- Duplicate parameters.
- A `#` fragment placed before the `?` query. Parameters after the `#` are not sent.
- A hard-coded `gclid`, `gbraid`, `wbraid` or `fbclid`. These are added by the platforms' auto-tagging and are never pasted into a URL.
- `http` instead of `https`, or a missing scheme.

Warning (worth a look, not blocking):

- A `utm_medium` outside the common values: `cpc`, `paid_social`, `email`, `referral`.

## The cleaned URL

It applies the safe fixes: `https`, the fragment moved after the query, UTM names and values lowercased, spaces encoded, duplicates reduced to the first value, and pasted click IDs removed. It never invents a missing UTM value, so you fill those in yourself.

Google Ads adds `gclid` itself when auto-tagging is on (Admin > Account settings > Auto-tagging). Meta adds `fbclid` to clicks.

## Limits

It reads the URL text only. It cannot tell you whether the page loads, redirects keep your parameters, or your naming convention matches your reports.

## Sources

- Google Analytics Help, collecting campaign data with custom URLs (UTM parameters): https://support.google.com/analytics/answer/10917952
- Google Ads Help, about auto-tagging (`gclid`, `gbraid`, `wbraid`): https://support.google.com/google-ads/answer/3095550
- Meta Business Help Centre, URL parameters on ad clicks (`fbclid`).

## Licence

MIT. See `LICENSE`.

Built by Daniel Bello.
