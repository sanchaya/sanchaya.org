// Browser check of the homepage wall against a served dist: node scripts/test_wall.mjs [base URL]
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base = (process.argv[2] || 'http://127.0.0.1:4321').replace(/\/$/, '');
const browser = await chromium.launch();
async function check(path, viewport) {
  const context = await browser.newContext({ viewport }), errors = [];
  // Project sites are stubbed, so this tests the wall and not their uptime.
  await context.route(/\/\/[\w-]+\.sanchaya\.(net|org)\//, r => r.fulfill({ contentType: 'text/html', body: '<a id="in" href="?2">inside</a>' }));
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base + path, { waitUntil: 'domcontentloaded' });
  const open = () => page.locator('#viewer[open]').count(), hash = () => page.evaluate(() => location.hash);
  const pick = (sel) => page.locator(sel).first().getAttribute('data-open');
  const framed = await pick('.tile[data-embed]'), carded = await pick('.tile:not([data-embed])');
  assert(framed && carded, 'needs one framable and one refusing project');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'horizontal overflow');
  if (viewport.width >= 1100) {  // the menu starts open beside the page, and closing it is remembered
    const beside = () => page.evaluate(() => document.querySelector('main').getBoundingClientRect().left >= document.querySelector('#dock-panel').getBoundingClientRect().right && !document.querySelector('#dock-panel').inert);
    assert.equal(await beside(), true);
    await page.click('#dock-close'); await page.reload({ waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('#dock-panel').evaluate(el => el.inert), true, 'closed menu is remembered');
    await page.click('#dock-tab'); await page.reload({ waitUntil: 'domcontentloaded' });
    assert.equal(await beside(), true);
    await page.fill('#dock-search', framed.split('-')[0]); await page.click(`#dock [data-open="${framed}"]`);
    await page.locator('#v-body iframe').waitFor();
    assert.equal(await page.locator('#viewer').evaluate(el => el.getBoundingClientRect().left), 0, 'an open project gets the full width');
    await page.click('#v-close'); assert.equal(await beside(), true);
  } else assert.equal(await page.locator('#dock-panel').evaluate(el => el.inert), true);

  await page.click(`.tile[data-open="${framed}"]`);
  await page.locator('#v-body iframe').waitFor();
  assert.equal(await hash(), '#w=' + framed);
  await page.click('#v-share');  // shares the project's own page, and Escape closes only the sheet
  const shared = new URL(await page.locator('#share a').first().getAttribute('href')).searchParams.get('text').split('\n')[1];
  assert(shared.endsWith(`${path}projects/${framed}/`), shared);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#share').isVisible(), false); assert.equal(await open(), 1);
  await page.keyboard.press('Escape');
  assert.equal(await open(), 0); assert.equal(await hash(), '');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.open), framed, 'focus returns to the tile');

  await page.click(`.tile[data-open="${framed}"]`);
  await page.click('#dock-tab');
  await page.fill('#dock-search', carded.split('-')[0]);
  await page.click(`#dock [data-open="${carded}"]`);
  await page.locator('#v-body .vcard').waitFor();
  assert.equal(await page.locator('#v-body iframe').count(), 0);
  await page.goBack();
  await page.waitForFunction(() => !document.querySelector('#viewer').open);  // Back goes to the wall, not the previous project
  assert.equal(await page.locator('main').evaluate(el => el.inert), false);
  await page.goForward();
  await page.locator('#v-body .vcard').waitFor();

  await page.goto('about:blank'); await page.goto(`${base}${path}#w=${framed}`, { waitUntil: 'domcontentloaded' });
  await page.frameLocator('#v-body iframe').locator('#in').click();
  await page.click('#v-close');
  assert.equal(await open(), 0);
  await page.click('.site-header .share-open');
  assert.match(await page.locator('#share a').first().getAttribute('href'), new RegExp(encodeURIComponent(await page.locator('meta[property="og:url"]').getAttribute('content')) + '$'));
  await page.keyboard.press('Escape');
  assert.deepEqual(errors, []);
  await context.close();
}
try {
  await Promise.all(['/', '/en/'].flatMap(p => [check(p, { width: 1440, height: 900 }), check(p, { width: 390, height: 844 })]));
  console.log('Wall: open, deep link, switch, Back, focus and card fallback passed in both languages, desktop and mobile');
} finally { await browser.close(); }
