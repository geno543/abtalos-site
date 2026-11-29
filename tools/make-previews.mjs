// Stills of each solution's live demo (its finished state), for the services list's hover preview:
// public/previews/<locale>-<slug>.webp. Needs the export served (default http://127.0.0.1:4323).
//   node tools/make-previews.mjs [base-url]
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const base = process.argv[2] ?? 'http://127.0.0.1:4323';
const slugs = ['ai-agents', 'automations', 'computer-vision', 'iot', 'robotics', 'apps-web', 'geo-seo'];
mkdirSync('public/previews', { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=d3d11'] });
for (const locale of ['en', 'ar']) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' });
  await page.goto(`${base}${locale === 'ar' ? '/ar' : ''}/solutions.html`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  for (const s of slugs) {
    const el = page.locator(`#${s} .console`);
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const buf = await el.screenshot();
    await sharp(buf).resize({ width: 840 }).webp({ quality: 82 }).toFile(`public/previews/${locale}-${s}.webp`);
    console.log(locale, s);
  }
  await page.close();
}
await browser.close();
