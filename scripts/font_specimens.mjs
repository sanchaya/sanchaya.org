// Draws each Karnata Kuvempu font's name in its own letters: node scripts/font_specimens.mjs <folder of .ttf files>
// Pictures, not web fonts, so the font files stay private until the release. Run it again when a font changes.
import { readFile, mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
const dir = process.argv[2];
if (!dir) throw new Error('Give the folder that holds the .ttf files');
const names = JSON.parse(await readFile('src/data/kuvempu-fonts.json', 'utf8'));
await mkdir('public/kuvempu-fonts', { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ deviceScaleFactor: 2 });
  for (const [en, kn] of Object.entries(names)) {
    const font = await readFile(`${dir}/Karnata Kuvempu ${en}.ttf`, 'base64');
    await page.setContent(`<!doctype html><html lang="kn"><style>@font-face{font-family:f;src:url(data:font/ttf;base64,${font})}body{margin:0}b{display:inline-block;font:400 64px/112px f;height:112px;padding:0 6px;color:#18181b;white-space:nowrap}</style><b>${kn}</b>`);
    await page.evaluate(async () => { await document.fonts.load('64px f', 'ಕ'); await document.fonts.ready; });
    await page.locator('b').screenshot({ path: `public/kuvempu-fonts/${en.toLowerCase()}.png`, omitBackground: true });
  }
} finally { await browser.close(); }
