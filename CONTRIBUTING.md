# Contributing

## Welcome contributions

- New industry templates (send a full `index.html` + `styles.css` pair, following the token conventions in `references/data-extraction.md`)
- Improvements to the scraper's data extraction (`scripts/scrape-maps.mjs`)
- Fixes to the Vercel deploy flow (`scripts/deploy-to-vercel.mjs`)
- Pitch Toolkit copy improvements (`pitch/`)

## How to test

1. Run `bash scripts/setup.sh` to install dependencies
2. Set `VERCEL_TOKEN` (get one at vercel.com/account/tokens)
3. Run the scraper against a real Google Maps URL: `node scripts/scrape-maps.mjs <url> --dry-run`
4. For template changes: manually replace `{{TOKEN}}` placeholders with sample data and open the HTML file in a browser
5. For SKILL.md changes: paste the updated instructions into Claude and verify behavior against a real Maps URL

## PR format

Include one before/after example: what the output looked like before your change, and after. For template PRs, a screenshot is enough.

## What must never change

- No paid APIs for scraping — must stay free (Playwright only)
- No working contact forms in generated sites — those are a post-deal upsell, not part of the base pitch site
- Every template must keep click-to-call, click-to-email, click-to-directions, and the LocalBusiness JSON-LD schema

## First issue

Check issues labeled [`good first issue`](../../labels/good%20first%20issue).
