# AI Traffic Checker: is AI search sending you visitors?

Paste your GA4 traffic sources and see which visits came from AI assistants, plus a ready-to-paste channel rule.

Everything runs in your browser. There are no network calls, no trackers and no forms that post. What you paste never leaves your device.

## How to use it

1. In GA4 open **Reports > Acquisition > Traffic acquisition**.
2. Set the primary dimension to **Session source / medium**.
3. Export or copy the rows, then paste them into the tool (tab-separated or CSV). Include the header row if you can; the sessions and key events (or purchases) columns are found by name. Without a header, columns are read as source / medium, sessions, key events.
4. Check the editable list of AI assistant domains. The table shows matching rows, their sessions, their share of the pasted sessions and their key events or purchases.
5. Copy the generated regex and set up the channel in GA4:
   - **Admin > Data display > Channel groups > Create new channel group**
   - Add a channel **AI assistants** with the condition **Source matches regex** and your regex.
   - Place it **above Referral**. Order matters: the first matching channel wins.

## Starting domain list

chatgpt.com, chat.openai.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai, you.com, phind.com. Edit it in the tool to add or remove assistants.

## Read this before quoting the result

Some AI visits arrive without a referrer and show as Direct. The count is a floor, not the total.

## Files

- `index.html`, `app.js`, `style.css`: the tool. Open `index.html` in a browser.
- `LICENSE`: MIT.

## Sources

- PPC Land, December 2026: Google Analytics shows AI search clicks, but not what visitors did next.
- GA4 menu paths (Traffic acquisition report, custom channel groups, rule order) as checked in the build brief for this tool.

Built by Daniel Bello.
