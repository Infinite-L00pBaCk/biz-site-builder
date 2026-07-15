# 🏗️ BizSite Builder — Google Maps link to deployed pitch site in 2 minutes

<div align="center">

**Paste a Google Maps URL. Get a live, production-quality business website plus a full Pitch Toolkit — in under 2 minutes, with zero paid APIs.**

[![Stars](https://img.shields.io/github/stars/rishiidev/biz-site-builder?style=for-the-badge&color=gold)](https://github.com/rishiidev/biz-site-builder/stargazers)
[![CI](https://github.com/rishiidev/biz-site-builder/actions/workflows/validate.yml/badge.svg)](https://github.com/rishiidev/biz-site-builder/actions)
[![License](https://img.shields.io/github/license/rishiidev/biz-site-builder?style=for-the-badge)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-blue?style=for-the-badge)](https://github.com/rishiidev/biz-site-builder/releases)

*Works in Claude Code, Claude Desktop, and Cowork. Free Playwright scraper — no Google Places API key, no credit card.*

</div>

> BizSite Builder turns any Google Maps business listing into a deployed pitch site — plus the email, script, and pricing you need to close the sale — in the time it takes to make coffee.

---

## The Problem

You want to pitch local businesses a website. That means: manually copying their name, hours, phone, address, and reviews. Picking a template. Writing copy. Finding photos. Deploying. Writing a pitch email. All before you've even talked to them — and most never get a reply because there's nothing to *show*.

## The Fix

```
build site for https://maps.app.goo.gl/abc123
```

BizSite Builder scrapes the listing, picks an industry-matched template, fills in every token with real data, deploys it live to Vercel, and hands you a ready-to-send pitch email — all in one shot.

---

## Install

| Platform | Command |
|----------|---------|
| **Claude Code** | `/plugin install github:rishiidev/biz-site-builder` |
| **Cowork** | `/plugin install github:rishiidev/biz-site-builder` |
| **Claude.ai** | Download [`.skill` file](../../releases/latest) → import |

Then one-time setup:
```bash
bash scripts/setup.sh          # installs Playwright + deps
export VERCEL_TOKEN=<your-token>   # from vercel.com/account/tokens
```

---
<div align="center">
<b>If this gets you a client faster, star it — takes 2 seconds.</b><br>
<a href="https://github.com/rishiidev/biz-site-builder">⭐ Star on GitHub</a>
</div>

---

## Core Features

| Feature | What it does |
|---------|--------------|
| Free scraper | Playwright + stealth plugin scrapes name, category, rating, reviews, hours, photos, address, phone. No paid API, no credit card. |
| 12 industry templates | Contractor, restaurant, salon, medical, fitness, legal, retail, auto, landscaping, real estate, photography, education — each with a structure and CRO pattern suited to that business type, not just a palette swap. |
| Three modes | **Quick** (zero questions, done in one shot), **Smart** (3 highest-impact questions), **Custom** (full control over tone, colors, sections). |
| Direct Vercel deploy | No GitHub repo required at pitch time. Straight to a live URL via the Vercel REST API. |
| Auto design QA | Auto-invokes `ui-ux-pro-max`, `taste-skill`, and `frontend-design` during generation for layout, contrast, and copy polish. |
| Pitch Toolkit | Ready-to-send email, 30-second talking script, objection handlers, and a price recommendation based on the business's review count. |

### Before → After

**Before:** Manually build a demo site, hoping the business owner replies to a cold pitch about work they haven't seen.

**After:**
```
build site for <maps link>
→ https://luigis-bistro-x7k2.vercel.app  (live, in ~90 seconds)
→ Pitch email: ready to paste
→ 30-second script: ready to say
→ Suggested price: $350
```

---

## All Commands

| Command | Behavior |
|---------|----------|
| `build site for <maps url>` | Smart mode — asks 3 key questions, then builds |
| `build site for <maps url>, quick` | Zero questions, best-guess everything |
| `build site for <maps url>, custom` | Full control over template, tone, colors, sections |
| `node scripts/scrape-maps.mjs <url> --dry-run` | Test the scraper without deploying |
| `node scripts/deploy-to-vercel.mjs <dir> "<name>"` | Deploy a generated site directory manually |

---

## What gets included pre-deal

| Included | Why |
|----------|-----|
| Click-to-call / click-to-email / click-to-directions | Immediate value, zero backend needed |
| Business hours + live Open/Closed indicator | Pulled straight from scraped hours |
| Review cards | Social proof from their own Google reviews |
| LocalBusiness JSON-LD schema | Base SEO out of the box |
| Mobile-responsive layout | Non-negotiable in 2026 |

## What's held back for the upsell

| Held back | Why |
|-----------|-----|
| Working contact form | Wired to Formspree only after the client approves and pays |
| Analytics (GA4) | Sold as a post-deal add-on |
| Custom domain | Upsell once they've seen the site live |
| CMS (Decap on Netlify) | Sold only if the client wants to self-edit |
| Full SEO strategy / review management | Ongoing retainer service, not part of the base pitch |

---

## Platform Notes

| Platform | Notes |
|----------|-------|
| Claude Code | Full workflow, including Playwright scraping and Vercel deploy from your terminal |
| Cowork | Same workflow, background-job friendly |
| Claude.ai | Import the `.skill` file; scraping/deploy steps still require local Node.js |

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=rishiidev/biz-site-builder&type=Date)](https://star-history.com/#rishiidev/biz-site-builder&Date)

---

## License

MIT — see [LICENSE](LICENSE).

---
<div align="center">
<b>Found BizSite Builder useful? A ⭐ star helps others find it.</b><br>
<a href="https://github.com/rishiidev/biz-site-builder">⭐ Star this repo</a>
</div>
