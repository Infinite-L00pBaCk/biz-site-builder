#!/usr/bin/env node
import { chromium } from 'playwright-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import { writeFileSync } from 'fs';

chromium.use(StealthPlugin());

async function resolveShortUrl(url) {
  if (!url.includes('maps.app.goo.gl') && !url.includes('goo.gl/maps')) return url;
  const response = await fetch(url, { redirect: 'follow' });
  return response.url;
}

export async function scrapeGoogleMaps(inputUrl) {
  const url = await resolveShortUrl(inputUrl);
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    viewport: { width: 1280, height: 800 },
    locale: 'en-US'
  });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 20000 });
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(2500);

    const data = await page.evaluate(() => {
      const getText = (sel) => document.querySelector(sel)?.textContent?.trim() ?? null;

      const name = getText('h1.DUwDvf') ?? getText('h1') ?? document.title.split(' - ')[0];
      const category = getText('button.DkEaL') ?? getText('[jsaction*="pane.rating.category"]');

      const ratingEl = document.querySelector('div.F7nice span[aria-hidden="true"]');
      const rating = ratingEl ? parseFloat(ratingEl.textContent) : null;

      const reviewEl = document.querySelector('div.F7nice span[aria-label*="review"]')
                    ?? document.querySelector('span[aria-label*="review"]');
      const reviewCount = reviewEl
        ? parseInt(reviewEl.getAttribute('aria-label').replace(/[^0-9]/g, ''))
        : null;

      const address = getText('button[data-item-id="address"] .Io6YTe')
                   ?? getText('[data-tooltip="Copy address"] .Io6YTe');

      const phone = getText('button[data-item-id*="phone"] .Io6YTe')
                 ?? getText('[data-tooltip="Copy phone number"] .Io6YTe');

      const hoursRows = document.querySelectorAll('table.eK4R0e tr');
      const hours = {};
      hoursRows.forEach(row => {
        const day = row.querySelector('td:first-child')?.textContent?.trim().toLowerCase();
        const time = row.querySelector('td:last-child')?.textContent?.trim();
        if (day && time) hours[day] = time;
      });

      const reviewEls = document.querySelectorAll('.jftiEf');
      const reviews = Array.from(reviewEls).slice(0, 5).map(el => ({
        text: el.querySelector('.wiI7pd')?.textContent?.trim() ?? '',
        author: el.querySelector('.d4r55')?.textContent?.trim() ?? 'Customer',
        rating: el.querySelectorAll('.kvMYJc[aria-label*="star"]').length || 5
      })).filter(r => r.text.length > 20);

      const description = getText('[data-attrid="description"] span')
                       ?? getText('.PYvSYb')
                       ?? null;

      const photoEls = document.querySelectorAll('button[jsaction*="heroHeaderImage"] img, .RZ66Rb img');
      const photos = Array.from(photoEls).slice(0, 8)
        .map(img => img.src || img.dataset.src)
        .filter(src => src && src.startsWith('https'));

      const websiteEl = document.querySelector('a[data-item-id="authority"]');
      const website = websiteEl?.href ?? null;

      const priceEl = document.querySelector('span[aria-label*="Price"]');
      const priceRange = priceEl?.getAttribute('aria-label') ?? null;

      return { name, category, rating, reviewCount, address, phone, hours, reviews, description, photos, website, priceRange };
    });

    await browser.close();
    return data;
  } catch (err) {
    await browser.close();
    throw err;
  }
}

export function validateData(data) {
  const required = ['name', 'category', 'phone', 'address'];
  const found = required.filter(k => data[k]);
  return { valid: found.length >= 3, found, missing: required.filter(k => !data[k]) };
}

// CLI
const url = process.argv[2];
const dryRun = process.argv.includes('--dry-run');

if (!url) {
  console.error('Usage: node scrape-maps.mjs <google-maps-url> [--dry-run]');
  process.exit(1);
}

scrapeGoogleMaps(url)
  .then(data => {
    const { valid, missing } = validateData(data);
    const json = JSON.stringify(data, null, 2);
    if (dryRun) {
      console.log(json);
      if (!valid) console.warn(`\n⚠️  Low data quality. Missing: ${missing.join(', ')}`);
    } else {
      writeFileSync('extracted-data.json', json);
      console.log('✅ Saved to extracted-data.json');
      if (!valid) console.warn(`⚠️  Low data quality. Missing: ${missing.join(', ')}`);
    }
  })
  .catch(err => {
    console.error('❌ Scrape failed:', err.message);
    process.exit(1);
  });
