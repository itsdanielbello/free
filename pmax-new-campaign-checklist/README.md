# Performance Max New-Campaign Checklist

Check the Performance Max settings worth reviewing before you spend, in one sheet.

This is a single CSV. Each row is one setting to look at in a new campaign before it goes live.

## How to use it before every new campaign

- Import the sheet into your own Google Sheets file (steps below).
- Open the new campaign in Google Ads and go to its Settings.
- Work down the rows. For each one, open the place named in **Where to find it**, read **What to check**, and compare it with your own account.
- Mark **Checked (Y/N)** as `Y` once you have looked and made a decision you can explain.
- Save a copy of the finished sheet with the campaign name. Start from a fresh import for the next campaign.

Nothing in this sheet is a fixed default. Google Ads changes its menus and defaults over time, so confirm what you see in your own account.

## Import into Google Sheets

- Open Google Sheets and create a blank spreadsheet.
- Choose File > Import > Upload and select `pmax-checklist.csv`.
- Set the import location to 'Replace spreadsheet' and the separator type to 'Comma'.
- Turn off 'Convert text to numbers, dates and formulas'.
- Choose Import data, then wrap the text in columns B to F so long cells are readable.
- Optional: select the last column and use Insert > Checkbox, if you prefer ticks to Y/N.

## Columns

- **Setting**: the thing to review.
- **Where to find it**: the menu path in Google Ads, starting from the campaign.
- **What to check**: what to look at and the question to answer.
- **What to choose for most stores**: a starting suggestion for a typical online store. Change it if your situation differs.
- **Why it matters**: what can go wrong if you skip it.
- **Source**: the Google Ads Help page the row is based on, by page name. Search the name in Google Ads Help. Titles can change, so use the closest match.
- **Checked (Y/N)**: yours to fill in.

This sheet has no calculated columns, so there are no formulas to maintain.

## A note on the first row

The asset automation row is based on something Daniel noticed and wrote about in a recent carousel: new Performance Max campaigns turn site-image pulling on by default. Do not take his word for it. Open Asset optimization in your own campaign and confirm what yours shows.

## Sources

Google Ads Help pages, by name:

- About Performance Max campaigns
- About automatically created assets
- About final URL expansion for Performance Max campaigns
- About brand exclusions
- About customer acquisition goals
- About location targeting and location options
- About conversion goals
- About audience signals for Performance Max campaigns
- About target ROAS bidding strategy

## Licence

MIT. See `LICENSE`. Copyright Daniel Bello.
