# Data Extraction Guide — BizSite Builder

## URL Formats

| Format | Example | Action |
|--------|---------|--------|
| Full place URL | `maps.google.com/maps/place/...` | Use directly |
| Short link | `maps.app.goo.gl/xxxxx` | Follow redirect first |
| CID format | `google.com/maps?cid=123456` | Use directly |

## Playwright Extraction Strategy

Run `scrape-maps.mjs` which:
1. Resolves short URLs via fetch redirect
2. Launches Chromium with stealth plugin
3. Navigates with `waitUntil: networkidle`
4. Scrolls to 600px to trigger lazy content
5. Waits 2500ms for dynamic elements
6. Extracts all fields via `page.evaluate()`

## Data Quality Thresholds

| Quality Level | Definition | Action |
|--------------|------------|--------|
| Good | 4+ required fields found | Proceed with any mode |
| Weak | 3 required fields | Proceed but flag in Quick mode |
| Poor | < 3 required fields | Always escalate to Smart mode |

Required fields: name, category, phone, address

## Fallback Chain

```
Attempt 1: Playwright default (networkidle + 2.5s wait)
  → If < 3 required fields:
Attempt 2: Retry with 5s wait + scroll to 1200px
  → If still < 3 required fields:
Escalate: Switch to Smart mode, show what was found, ask user to fill gaps
```

## Token Replacement Map

| Token | Source | Example |
|-------|--------|---------|
| {{NAME}} | name | Acme Plumbing |
| {{TAGLINE}} | Generated | Your pipes, our priority |
| {{CATEGORY}} | category | Plumber |
| {{CATEGORY_LOWER}} | category.toLowerCase() | plumber |
| {{PHONE}} | phone | (555) 123-4567 |
| {{PHONE_RAW}} | digits only | 5551234567 |
| {{ADDRESS}} | address | 123 Main St, Springfield |
| {{ADDRESS_ENCODED}} | encodeURIComponent(address) | 123%20Main%20St |
| {{RATING}} | rating | 4.7 |
| {{REVIEW_COUNT}} | reviewCount | 23 |
| {{STARS_HTML}} | Generated ★ string | ★★★★★ |
| {{DESCRIPTION}} | description or generated | Professional plumbing... |
| {{HOURS_ROWS}} | Generated from hours object | <tr><td>Monday</td>... |
| {{SERVICES_CARDS}} | Generated from category/reviews | <div class="card">... |
| {{REVIEW_CARDS}} | Generated from reviews array | <div class="card">... |
| {{PHOTO_1}} | photos[0] | https://... |
| {{YEAR}} | new Date().getFullYear() | 2026 |
| {{CITY}} | Extracted from address | Springfield |
| {{COLOR_PRIMARY}} | From design-guidelines.md | #3B82F6 |
| {{FONT_HEADING}} | From design-guidelines.md | Outfit |
| {{FONT_BODY}} | From design-guidelines.md | Inter |
| {{HOURS_JSON}} | JSON.stringify(hours) | {"monday":"9am-5pm"} |
