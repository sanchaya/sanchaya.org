import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { classify, mergeCatalog } from './catalog_rules.mjs';

const SOURCE = 'https://classicalkannada.org/sanchaya/';
const ROOT = new URL('../', import.meta.url).pathname;
const OUT = join(ROOT, 'src/data/project-catalog.json');
const IMAGE_DIR = join(ROOT, 'public/project-images');
const ECOSYSTEM_DIR = join(ROOT, 'public/ecosystem');

const decode = (value = '') => value
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&#038;/g, '&').replace(/&nbsp;/g, ' ')
  .replace(/&quot;/g, '"').replace(/&#8211;/g, '–').replace(/&#8217;/g, '’').replace(/&#x27;/g, "'")
  .replace(/\s+/g, ' ').trim();
const pick = (html, pattern) => decode(html.match(pattern)?.[1] || '');
const absolute = (href, base = SOURCE) => new URL(href, base).href;

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(25000), headers: { 'user-agent': 'Sanchaya.org migration/1.0' } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response;
}

const indexHtml = await (await get(SOURCE)).text();
const seeds = [];
for (const section of indexHtml.matchAll(/<section class="wl sl" id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)) {
  const categoryKey = section[1];
  const body = section[2];
  const category = pick(body, /<h2>([\s\S]*?)<\/h2>/).replace(/[೦-೯0-9]+$/, '').trim();
  for (const card of body.matchAll(/<a class="scard" href="([^"]+)">([\s\S]*?)<\/a>/g)) {
    const href = absolute(card[1]);
    const cardHtml = card[2];
    seeds.push({
      slug: new URL(href).pathname.split('/').filter(Boolean).at(-1),
      sourceUrl: href,
      categoryKey,
      category,
      nameKn: pick(cardHtml, /<strong>([\s\S]*?)<\/strong>/),
      summaryKn: pick(cardHtml, /<span class="meta">([\s\S]*?)<\/span>/),
      displayUrl: pick(cardHtml, /<span class="sh">([\s\S]*?)<\/span>/),
      sourceImage: cardHtml.match(/<img[^>]+src="([^"]+)"/)?.[1] || ''
    });
  }
}

await mkdir(IMAGE_DIR, { recursive: true });
await mkdir(ECOSYSTEM_DIR, { recursive: true });
// The source catalogue shows a scanner's notice and a blank page for these two; use real covers from the same collections.
const COVERS = {
  'galaganatha-sanchaya-net': 'https://archive.org/services/img/gnt.galaganathasamag0000drmmsam6',
  'niranjana-sanchaya-net': 'https://archive.org/services/img/Chirasmarane_niranjana001'
};
// The source catalogue still gives the old portal's figures; these are from the new Vachana Sanchaya, 31 December 2026.
const DETAILS = {
  'vachana-sanchaya-net': {
    detailKn: '೨೫೩ ವಚನಕಾರರ ೨೨,೮೩೯ ವಚನಗಳು. ವಚನಕಾರರಲ್ಲಿ ೩೫ ಮಹಿಳೆಯರಿದ್ದಾರೆ. ಸಂಶೋಧನೆಗಾಗಿ ಪ್ರತಿ ಪದವೂ ಅದು ಬರುವ ವಚನಗಳು ಮತ್ತು ವಚನಕಾರರಿಗೆ ಕೊಂಡಿ ಹೊಂದಿದೆ.',
    detailEn: '22,839 vachanas by 253 vachanakaras, 35 of them women. Every word links to the vachanas and poets that use it, for research.'
  }
};
let cursor = 0;
const projects = new Array(seeds.length);
async function worker() {
  while (cursor < seeds.length) {
    const index = cursor++;
    const seed = seeds[index];
    const html = await (await get(seed.sourceUrl)).text();
    const htmlEn = await (await get(seed.sourceUrl.replace('.org/', '.org/en/'))).text();
    const sizeKn = pick(html, /<dt>ಗಾತ್ರ<\/dt><dd>([\s\S]*?)<\/dd>/), sizeEn = pick(htmlEn, /<dt>Size<\/dt><dd>([\s\S]*?)<\/dd>/);
    const detailEn = pick(htmlEn, /<p class="pintro">([\s\S]*?)<\/p>/);
    const liveUrl = html.match(/<p class="pgo">[\s\S]*?<a[^>]+href="([^"]+)"/)?.[1] || `https://${seed.displayUrl}`;
    const ownership = classify(liveUrl);
    const imageHref = COVERS[seed.slug] || html.match(/<figure class="pfig">[\s\S]*?<img[^>]+src="([^"]+)"/)?.[1] || seed.sourceImage;
    let imagePath;
    const imageSource = imageHref ? absolute(imageHref, seed.sourceUrl) : undefined;
    if (imageSource && ownership === 'verified-sanchaya-domain') {
      try {
        const image = await get(imageSource);
        const type = image.headers.get('content-type')?.split(';')[0];
        const ext = {'image/webp':'webp','image/png':'png','image/jpeg':'jpg','image/avif':'avif'}[type];
        if (!ext) throw new Error('Unsupported image type: ' + type);
        const imageName = `${seed.slug}.${ext}`;
        await writeFile(join(IMAGE_DIR, imageName), Buffer.from(await image.arrayBuffer()));
        imagePath = `/project-images/${imageName}`;
      } catch (error) { console.warn(`Image skipped for ${seed.slug}: ${error.message}`); }
    }
    projects[index] = {
      slug: seed.slug,
      nameKn: pick(html, /<article class="work proj">[\s\S]*?<h1>([\s\S]*?)<\/h1>/) || seed.nameKn,
      nameEn: pick(htmlEn, /<article class="work proj">[\s\S]*?<h1>([\s\S]*?)<\/h1>/) || seed.displayUrl,
      category: seed.category,
      categoryKey: seed.categoryKey,
      url: liveUrl,
      summaryKn: pick(html, /<p class="tagline">([\s\S]*?)<\/p>/) || seed.summaryKn,
      detailKn: pick(html, /<p class="pintro">([\s\S]*?)<\/p>/) || seed.summaryKn,
      summaryEn: pick(htmlEn, /<p class="tagline">([\s\S]*?)<\/p>/) || sizeEn || detailEn || undefined,
      detailEn: detailEn || undefined,
      sizeKn: sizeKn || undefined,
      sizeEn: sizeEn || undefined,
      image: imagePath,
      imageSource,
      imageKind: imagePath ? 'catalogue-source' : undefined,
      status: 'unverified-live-status',
      sourceUrl: seed.sourceUrl,
      ownership,
      sourceLicense: undefined,
      ...DETAILS[seed.slug]
    };
  }
}

await Promise.all(Array.from({ length: 8 }, worker));
if (projects.length < 119) throw new Error(`Expected at least 119 source entries, found ${projects.length}`);
const curated = JSON.parse(await readFile(join(ROOT, 'src/data/projects.json'), 'utf8'));
const result = mergeCatalog(curated, projects);
// Verified screenshots live only in the published catalogue, so a refresh must carry them over.
const previous = new Map(JSON.parse(await readFile(OUT, 'utf8')).map(p => [p.slug, p]));
for (const p of result.projects) if (!p.desktopImage) {
  const { desktopImage, mobileImage, capturedAt, captureSource } = previous.get(p.slug) || {};
  Object.assign(p, { desktopImage, mobileImage, capturedAt, captureSource });
}
const reviewDir = join(ROOT, 'output');
await mkdir(reviewDir, {recursive: true});
await writeFile(join(reviewDir, 'project-review.json'), JSON.stringify({source:SOURCE, sourceCount:projects.length, review:result.review, publishedCount:result.projects.length}, null, 2) + '\n');
await writeFile(OUT, JSON.stringify(result.projects, null, 2) + '\n');
const manifest = { schemaVersion: '1.1', generatedAt: new Date().toISOString(), source: SOURCE, sourceCount: projects.length, projects: result.projects };
await writeFile(join(ECOSYSTEM_DIR, 'projects.json'), JSON.stringify(manifest, null, 2) + '\n');
await writeFile(join(ECOSYSTEM_DIR, 'projects.js'), `window.SanchayaEcosystem=Object.freeze(${JSON.stringify(manifest)});\n`);
console.log(`Evaluated ${projects.length} catalogue entries; ${result.projects.length} domain-scoped projects, ${result.review.length} require review.`);
