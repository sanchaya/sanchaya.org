// Photographs live project sites: node scripts/capture_projects.mjs [slug ...]
// With no slugs it takes only projects that still have neither a screenshot nor a real cover, so verified pictures are kept.
import { chromium } from 'playwright';
import sharp from 'sharp';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { classify } from './catalog_rules.mjs';
const only = process.argv.slice(2);
const queue = JSON.parse(await readFile('src/data/project-catalog.json', 'utf8'))
  .filter(p => only.length ? only.includes(p.slug) : !p.desktopImage && !p.imageSource?.includes('archive.org/services/img'))
  .flatMap(p => [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]].map(([device, viewport]) => ({ p, device, viewport })));
const out = 'output/project-captures';
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const report = [];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let job; job = queue.shift();) {
    const { p, device, viewport } = job, entry = { slug: p.slug, device }, page = await browser.newPage({ viewport });
    try {
      const response = await page.goto(p.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      if (!response?.ok()) throw Error('HTTP ' + response?.status());
      if (classify(page.url()) !== 'verified-sanchaya-domain') throw Error('Redirected to ' + page.url());
      await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});  // some portals stream forever
      // Collections draw their covers late; without this they come out as black boxes.
      await page.waitForFunction(() => [...document.images].every(i => i.complete || i.getBoundingClientRect().top > innerHeight), null, { timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(5000);
      const text = (await page.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').trim();
      if (text.length < 60 || /^(404|not found|just a moment|welcome to nginx|fatal error|warning:)/i.test(text)) throw Error('No real content: ' + text.slice(0, 80));
      await sharp(await page.screenshot()).webp({ quality: 80 }).toFile(`${out}/${p.slug}-${device}.webp`);
      Object.assign(entry, { url: page.url(), title: await page.title(), text: text.slice(0, 160), checkedAt: new Date().toISOString() });
    } catch (e) { entry.error = e.message.split('\n')[0]; }
    finally { await page.close(); }
    report.push(entry);
    console.log(entry.slug, device, entry.error || 'ok');
  }
}));
await browser.close();
await writeFile(`${out}/report.json`, JSON.stringify(report, null, 2) + '\n');
