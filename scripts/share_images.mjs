// Draws the 1200x630 link preview images in public/share: node scripts/share_images.mjs [slug or language ...]
// Run it after a project's name, address or screenshot changes. A page without its own image uses its language's site image.
import { readFile, mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
const only = process.argv.slice(2);
const catalog = JSON.parse(await readFile('src/data/project-catalog.json', 'utf8'));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const types = { jpg: 'jpeg', png: 'png', webp: 'webp' };
const src = async path => `data:image/${types[path.split('.').pop()]};base64,${await readFile('public' + path, 'base64')}`;
const logo = await src('/brand/sanchaya-logo.png');
const captures = await Promise.all(['bhasha', 'digital', 'fonts', 'classical-kannada', 'pustaka', 'vachana'].map(name => src(`/project-captures/${name}-sanchaya-desktop.webp`)));

const site = (title, lead) => `<div class="text"><div class="brand"><img src="${logo}"><b>ಸಂಚಯ<small>Sanchaya</small></b></div>
  <h1>${title}</h1><p>${lead}</p><span>sanchaya.org</span></div><div class="wall">${captures.map(c => `<img src="${c}">`).join('')}</div>`;
// These scans open on a blank page or a scanner's notice, not a cover.
const badCovers = new Set(['galaganatha-sanchaya-net', 'niranjana-sanchaya-net']);
const project = async p => {
  // Some portals already publish a 1200x630 preview of their own: use it whole.
  if (!p.desktopImage && /\/og(-image)?\.png$/.test(p.imageSource || '')) return `<img class="own" src="${await src(p.image)}">`;
  // Catalogue text cards and plain logos would only repeat the name, so the summary goes there instead.
  const image = p.desktopImage || (p.imageSource?.includes('archive.org/services/img') && !badCovers.has(p.slug) && p.image);
  return `<div class="text"><div class="brand"><img src="${logo}"><b>ಸಂಚಯ<small>Sanchaya</small></b></div>
  <h1>${esc(p.nameKn)}</h1><p>${esc(p.nameEn)}</p><span>${p.url.replace(/^https?:\/\/|\/$/g, '')}</span></div>
  <div class="shot">${image ? `<img src="${await src(image)}">` : `<blockquote>${esc(p.summaryKn)}</blockquote>`}</div>`;
};
const cards = [
  { name: 'kn', html: site('ಕನ್ನಡದ ನೆನಪು. ನಾಳೆಯ ತಂತ್ರಜ್ಞಾನ.', `${catalog.length} ಯೋಜನೆಗಳು, ಒಂದೇ ತಾಣದಲ್ಲಿ`) },
  { name: 'en', html: site('Kannada’s heritage. Tomorrow’s technology.', `${catalog.length} projects, in one place`) },
  ...await Promise.all(catalog.map(async p => ({ name: p.slug, html: await project(p) }))),
].filter(c => !only.length || only.includes(c.name));

const css = `*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;display:flex;align-items:center;gap:48px;padding:0 0 0 64px;background:#fff;color:#18181b;font-family:'Noto Sans','Noto Sans Kannada'}
body:after{content:'';position:fixed;inset:auto 0 0;height:10px;background:linear-gradient(90deg,#B3357C,#5A3795,#2D358E)}
.text{width:470px;flex:none;height:530px;display:flex;flex-direction:column}.brand{display:flex;gap:16px;align-items:center}.brand img{width:76px}.brand b{font-size:32px;line-height:1.3}.brand small{display:block;font-size:20px;font-weight:500;color:#68686f}
h1{font-size:76px;line-height:1.4;margin:auto 0 8px;padding-top:24px}p{font-size:32px;line-height:1.4;margin:0 0 auto;padding-bottom:20px;color:#3f3f46}span{font-size:24px;color:#5A3795;font-weight:600}
.shot{flex:1;height:100%;display:flex;align-items:center;justify-content:center;background:#f6f6f8;padding:40px}.shot img{max-width:100%;max-height:500px;border-radius:14px;box-shadow:0 12px 40px #2d358e30}.shot blockquote{margin:0;padding-left:32px;border-left:6px solid #5A3795;font-size:40px;font-weight:500;line-height:1.6}.own{position:absolute;inset:0;width:1200px;height:630px;z-index:1}
.wall{flex:1;height:100%;display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:32px;background:#f6f6f8;align-content:center}.wall img{width:100%;aspect-ratio:1200/750;object-fit:cover;object-position:top;border-radius:12px;box-shadow:0 6px 20px #2d358e26}`;
await mkdir('public/share', { recursive: true });
const browser = await chromium.launch();
try {
  const total = cards.length;
  await Promise.all(Array.from({ length: 4 }, async () => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    for (let card; card = cards.pop();) {
    const { name, html } = card;
    await page.setContent(`<!doctype html><html lang="kn"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Noto+Sans+Kannada:wght@400;500;600;700&display=block"><style>${css}</style>${html}`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      const text = document.querySelector('.text'), h1 = document.querySelector('h1'), img = document.querySelector('.shot img');
      if (!text) return;
      await document.fonts.ready;
      if (![...document.fonts].some(f => f.family.includes('Kannada') && f.status === 'loaded')) throw new Error('Kannada font did not load');
      const over = () => text.scrollHeight > text.clientHeight || h1.scrollWidth > h1.clientWidth;
      for (let size = 76; size > 30 && over(); size -= 2) h1.style.fontSize = size + 'px';
      if (over()) throw new Error('Name does not fit: ' + h1.textContent);
      if (img) img.style.width = Math.min(img.naturalWidth * 1.7, 570, 500 * img.naturalWidth / img.naturalHeight) + 'px';  // small covers stay sharp enough
    });
    await page.screenshot({ path: `public/share/${name}.jpg`, type: 'jpeg', quality: 82 });
  }
  }));
  console.log(`${total} preview images written`);
} finally { await browser.close(); }
