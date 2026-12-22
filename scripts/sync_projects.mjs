import { mkdir, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';

const SOURCE = 'https://classicalkannada.org/sanchaya/';
const ROOT = new URL('../', import.meta.url).pathname;
const OUT = join(ROOT, 'src/data/project-catalog.json');
const IMAGE_DIR = join(ROOT, 'public/project-images');
const ECOSYSTEM_DIR = join(ROOT, 'public/ecosystem');

const decode = (value = '') => value
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&#038;/g, '&').replace(/&nbsp;/g, ' ')
  .replace(/&quot;/g, '"').replace(/&#8211;/g, '–').replace(/&#8217;/g, '’')
  .replace(/\s+/g, ' ').trim();
const pick = (html, pattern) => decode(html.match(pattern)?.[1] || '');
const absolute = (href, base = SOURCE) => new URL(href, base).href;

async function get(url) {
  const response = await fetch(url, { headers: { 'user-agent': 'Sanchaya.org migration/1.0' } });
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
let cursor = 0;
const projects = new Array(seeds.length);
async function worker() {
  while (cursor < seeds.length) {
    const index = cursor++;
    const seed = seeds[index];
    const html = await (await get(seed.sourceUrl)).text();
    const liveUrl = html.match(/<p class="pgo">[\s\S]*?<a[^>]+href="([^"]+)"/)?.[1] || `https://${seed.displayUrl}`;
    const hostname = new URL(liveUrl).hostname;
    const ownership = /(^|\.)sanchaya\.(net|org)$/.test(hostname)
      ? 'verified-sanchaya-domain'
      : hostname === 'sanchaya.github.io' ? 'verified-open-source-resource' : 'partner-resource';
    const imageSource = absolute(html.match(/<figure class="pfig">[\s\S]*?<img[^>]+src="([^"]+)"/)?.[1] || seed.sourceImage, seed.sourceUrl);
    const imageName = `${seed.slug}.webp`;
    try {
      const image = await get(imageSource);
      await writeFile(join(IMAGE_DIR, imageName), Buffer.from(await image.arrayBuffer()));
    } catch (error) {
      console.warn(`Image skipped for ${seed.slug}: ${error.message}`);
    }
    projects[index] = {
      slug: seed.slug,
      nameKn: pick(html, /<article class="work proj">[\s\S]*?<h1>([\s\S]*?)<\/h1>/) || seed.nameKn,
      nameEn: seed.displayUrl,
      category: seed.category,
      categoryKey: seed.categoryKey,
      url: liveUrl,
      summaryKn: pick(html, /<p class="tagline">([\s\S]*?)<\/p>/) || seed.summaryKn,
      detailKn: pick(html, /<p class="pintro">([\s\S]*?)<\/p>/) || seed.summaryKn,
      image: `/project-images/${imageName}`,
      sourceUrl: seed.sourceUrl,
      ownership,
      sourceLicense: 'CC BY-SA 4.0'
    };
  }
}

await Promise.all(Array.from({ length: 8 }, worker));
if (projects.length < 110) throw new Error(`Expected at least 110 projects, found ${projects.length}`);
await writeFile(OUT, JSON.stringify(projects, null, 2) + '\n');
const manifest = { schemaVersion: '1.0', generatedAt: new Date().toISOString(), source: SOURCE, projects };
await writeFile(join(ECOSYSTEM_DIR, 'projects.json'), JSON.stringify(manifest, null, 2) + '\n');
await writeFile(join(ECOSYSTEM_DIR, 'projects.js'), `window.SanchayaEcosystem=Object.freeze(${JSON.stringify(manifest)});\n`);
console.log(`Synced ${projects.length} public project explanations and screenshots from ${SOURCE}`);
