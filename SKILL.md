---
name: biz-site-builder
description: Build and deploy a production-quality business website from a Google Maps link in under 2 minutes. Auto-invokes ui-ux-pro-max, taste-skill, and frontend-design for highest quality. Generates a Pitch Toolkit (email, script, pricing) for immediate client outreach.
trigger: Google Maps URL or "build site for" + business name/URL
---

# BizSite Builder

Convert a Google Maps business link into a deployed, revenue-generating pitch site with full Pitch Toolkit — in under 2 minutes.

## When This Skill Activates

Invoke when the user provides:
- A Google Maps URL (`google.com/maps/...` or `maps.app.goo.gl/...`)
- A phrase like "build site for [business name]"
- A phrase like "pitch site for [URL or business]"

## Mode Selection

Before scraping, determine mode:

| Mode | Trigger | Behavior |
|------|---------|---------|
| **Quick** | "quick", no other instruction | Zero questions. Scrape → best-guess template → generate → deploy. Done. |
| **Smart** | "smart", default if unclear | Ask only the 3 highest-impact questions (template choice, tagline, primary CTA). |
| **Custom** | "custom", "full control" | Ask full set of customization questions before generating. |

If the user just pastes a Google Maps URL with no mode, use **Smart mode**.

## Full Workflow

```
1. Receive Google Maps URL
2. Detect mode
3. [Smart/Custom] Ask mode-specific questions
4. Run scraper: node scripts/scrape-maps.mjs <url>
5. Select industry template
6. Auto-invoke: ui-ux-pro-max (design review), taste-skill (quality pass), frontend-design (if customizations needed)
7. Replace {{TOKEN}} placeholders with scraped data
8. Deploy: node scripts/deploy-to-vercel.mjs <dir> "<business-name>"
9. Generate Pitch Toolkit
10. Return: live URL + pitch email + talking script + upsell ladder
```

## Skill Auto-Invocations

This skill automatically triggers the following skills during site generation:
- **ui-ux-pro-max** — validates design decisions, color contrast, layout hierarchy
- **taste-skill** — applies taste-level polish pass to copy and visual tone
- **frontend-design** — used when Custom mode requests design customizations

You invoke these internally. The user does not need to know.

## Industry Template Selection

Map the business `category` field from scraped data to a template:

| Category Keywords | Template |
|------------------|----------|
| contractor, plumber, electrician, HVAC, roofing, remodel | `contractor` |
| restaurant, cafe, diner, bistro, pizza, sushi, bar | `restaurant` |
| salon, hair, nail, spa, beauty, barber | `salon` |
| doctor, dentist, medical, clinic, chiro, therapy | `medical` |
| gym, fitness, yoga, CrossFit, pilates, boxing | `fitness` |
| attorney, lawyer, law firm, legal | `legal` |
| store, shop, boutique, retail, clothing, gifts | `retail` |
| auto, car, mechanic, tire, brake, collision | `auto` |
| landscape, lawn, garden, tree, irrigation | `landscaping` |
| real estate, realtor, agent, property | `realestate` |
| photo, photographer, portrait, wedding photo | `photography` |
| tutor, school, academy, learning, education | `education` |
| vet, veterinary, animal hospital, pet clinic, pet care, animal clinic | `veterinary` |

If ambiguous, default to `contractor`.

## Token Replacement Map

Replace all `{{TOKEN}}` placeholders in template files before deploying:

| Token | Source |
|-------|--------|
| `{{NAME}}` | `data.name` |
| `{{TAGLINE}}` | AI-generated from name + category + description |
| `{{PHONE}}` | `data.phone` (formatted) |
| `{{PHONE_RAW}}` | `data.phone` (digits only, for `tel:` links) |
| `{{ADDRESS}}` | `data.address` |
| `{{ADDRESS_ENCODED}}` | `encodeURIComponent(data.address)` |
| `{{RATING}}` | `data.rating` |
| `{{REVIEW_COUNT}}` | `data.reviewCount` |
| `{{STARS_HTML}}` | Generate `<span class="star">★</span>` × floor(rating), half-star if .5+ |
| `{{DESCRIPTION}}` | `data.description` or AI-generated |
| `{{HOURS_ROWS}}` | Generate `<tr><td>Day</td><td>Hours</td></tr>` rows from `data.hours` |
| `{{HOURS_JSON}}` | JSON.stringify of parsed hours object |
| `{{SERVICES_CARDS}}` | Generate `<div class="service-card"><h3>…</h3><p>…</p></div>` per service |
| `{{REVIEW_CARDS}}` | Generate review card HTML per review in `data.reviews` |
| `{{PHOTO_1}}`–`{{PHOTO_6}}` | `data.photos[0]`–`data.photos[5]` (fallback to '' if missing) |
| `{{YEAR}}` | Current year |
| `{{CITY}}` | Extract city from `data.address` |
| `{{COLOR_PRIMARY}}` | From design-guidelines.md per industry |
| `{{FONT_HEADING}}` | From design-guidelines.md per industry |
| `{{FONT_BODY}}` | From design-guidelines.md per industry |

### Generating SERVICES_CARDS

If scraper returned services: use them directly.
If not: infer 6 likely services from the business category. Example for contractor:
```
Plumbing Repairs | Drain Cleaning | Water Heater Install | Emergency Services | Leak Detection | Pipe Replacement
```

### Generating REVIEW_CARDS

```html
<div class="review-card">
  <div class="review-card__stars"><span class="star">★</span>…</div>
  <p class="review-card__text">"[review text]"</p>
  <p class="review-card__author">— [author name]</p>
</div>
```

Use up to 3 reviews from scraped data. If fewer than 3, repeat the available ones.

### Generating HOURS_ROWS

```html
<tr><td>Monday</td><td>9:00 AM – 5:00 PM</td></tr>
```

If hours unavailable, use sensible defaults for the industry:
- Contractor/Auto/Retail: Mon–Fri 8am–6pm, Sat 9am–3pm
- Restaurant/Salon: Tue–Sun 11am–9pm
- Medical: Mon–Fri 8am–5pm
- Fitness: Mon–Fri 5am–10pm, Sat–Sun 7am–8pm

## Smart Mode Questions (3 only)

Ask these exactly, in order:
1. "Which industry best describes this business? [list 5 closest matches based on category]"
2. "One-line tagline for the hero section? Or I can generate one from their reviews."
3. "Primary call-to-action: Call Now / Get a Quote / Book Appointment / Get Directions?"

After answers, proceed immediately to generation. No more questions.

## Custom Mode Questions

Ask in batches of 3 to avoid overwhelming:

**Batch 1 — Identity:**
1. Industry template (show 12 options)
2. Tagline (generate or provide)
3. Primary CTA

**Batch 2 — Colors & Tone:**
4. Keep default color palette? (Yes / Choose different)
5. Tone: Professional / Friendly / Bold / Luxury
6. Any photos to use? (upload or use Google Maps photos)

**Batch 3 — Sections:**
7. Show pricing section? (Yes / No)
8. Show gallery? (Yes / No)
9. Any extra info to include?

## Data Fallback Chain

If scraper returns incomplete data:

1. **Attempt 1**: Normal scrape
2. **Attempt 2** (if < 4 fields): Wait 5s, scroll to 1200px, re-scrape
3. **Smart mode escalation**: Ask user for missing critical fields
4. **Quick mode fallback**: Generate best guesses from business name + category

Fields that block generation if missing: `name`. All others have fallbacks.

## Pre-Deal vs Post-Deal Features

**Always include (pre-deal):**
- Click-to-call (`tel:` links)
- Click-to-email (`mailto:` links)  
- Click-to-directions (Google Maps link)
- Business hours with Open/Closed indicator
- Review cards (social proof)
- LocalBusiness JSON-LD schema
- Mobile-responsive layout
- Base SEO (meta description, title, OG tags)
- Visual contact form (non-functional — shows layout only)

**NEVER include before client pays (post-deal):**
- Working contact form (add Formspree after client approves)
- Analytics (GA4/Plausible — add post-deal)
- Custom domain (upsell after they see the site)
- CMS (Decap on Netlify — sell after approval)
- Full SEO strategy (keyword research, sitemap — post-deal service)
- Google review management — post-deal retainer

## Deployment

```bash
VERCEL_TOKEN=<token> node scripts/deploy-to-vercel.mjs ./generated/<slug> "<Business Name>"
```

The deploy script:
1. Reads all files in the directory recursively
2. Uploads each file to Vercel file store (POST /v2/files)
3. Creates deployment (POST /v13/deployments)
4. Polls until status = READY (2.5s intervals, 60s timeout)
5. Returns the live URL

Project name is slugified: `My Pizza Place` → `my-pizza-place`

## Pitch Toolkit Output

After deployment, generate and output:

### Email Template
```
Subject: I built a website for [Business Name] — take a look

Hi [Owner Name],

I noticed [Business Name] doesn't have a website (or yours could use a refresh).

I already built one: [URL]

It's live right now. Takes 30 seconds to look at.

Worth a quick call? I can walk you through it and make any changes you'd like.

[Your Name]
[Your Phone]
```

### 30-Second Talking Script
```
"Hi, I'm [name]. I build websites for local businesses in [city]. 
I actually already made one for [Business Name] and wanted to show you — 
it's live right now at [URL]. Takes 30 seconds to look at. 
I can have it fully yours for $[price]. What do you think?"
```

### Pricing Recommendation

Based on review count:
- 0–10 reviews → $200 (quick win, low commitment pitch)
- 11–50 reviews → $300 (established business)
- 51–200 reviews → $400 (strong social proof, worth more)
- 200+ reviews → $500+ (premium established brand)

### Upsell Ladder (present after they say yes to base site)

| Tier | Add-On | Price |
|------|--------|-------|
| 1 | Working contact form (Formspree) | +$50 |
| 2 | Google Analytics setup | +$75 |
| 3 | Custom domain + SSL | +$100/yr |
| 4 | On-page SEO optimization | +$150 |
| 5 | CMS so they can edit it | +$200 |
| 6 | Google Business optimization | +$150 |
| 7 | Monthly SEO retainer | +$300/mo |

## Objection Handlers

**"How much does it cost?"**
> "The base site is $[price] — one time, you own it forever. Most clients recoup that from one new customer."

**"I already have a website."**
> "Totally fair. Want to take a look at what I built and compare? If yours is better, I'll walk away. Takes 30 seconds."

**"I need to think about it."**
> "Of course. The site stays live for 7 days so you can show it to your partner or team. What would make it easier to decide?"

## Error States

| Error | Response |
|-------|---------|
| Scraper returns empty | Ask user to paste business name + address manually |
| VERCEL_TOKEN missing | Print instructions: `export VERCEL_TOKEN=<your-token>` from vercel.com/account/tokens |
| Deploy times out | Retry once; if still failing, output files locally and explain manual upload |
| Template not found | Default to `contractor` template |

## File Structure

```
~/.claude/skills/biz-site-builder/
├── SKILL.md                     ← This file (agent brain)
├── scripts/
│   ├── package.json
│   ├── setup.sh                 ← Run once to install deps
│   ├── scrape-maps.mjs          ← Playwright scraper
│   └── deploy-to-vercel.mjs    ← Vercel API deployer
├── templates/
│   ├── contractor/              ← Reference implementation
│   ├── restaurant/
│   ├── salon/
│   ├── medical/
│   ├── fitness/
│   ├── legal/
│   ├── retail/
│   ├── auto/
│   ├── landscaping/
│   ├── realestate/
│   ├── photography/
│   └── education/
├── references/
│   ├── design-guidelines.md    ← Color palettes, typography per industry
│   └── data-extraction.md      ← Token map, fallback chains
└── pitch/
    ├── email-templates.md
    ├── talking-scripts.md
    └── pricing-guide.md
```

## Prerequisites

1. Node.js 18+
2. `VERCEL_TOKEN` environment variable (get at vercel.com/account/tokens)
3. Run `bash scripts/setup.sh` once to install Playwright + deps

## Example Full Run

```
User: "https://maps.app.goo.gl/abc123"

Agent:
1. Detects Google Maps URL
2. Smart mode (default)
3. Runs scraper → gets: name, category, rating, phone, address, hours, reviews, photos
4. Asks 3 Smart mode questions
5. Selects template (e.g., restaurant)
6. Auto-invokes ui-ux-pro-max for design validation
7. Replaces all {{TOKEN}} placeholders
8. Deploys to Vercel → gets live URL
9. Outputs:
   - Live URL: https://luigi-bistro-xyz.vercel.app
   - Pitch email (ready to send)
   - 30-sec talking script
   - Price recommendation: $350
   - Upsell ladder
```
