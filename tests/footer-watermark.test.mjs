import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist');
let server, browser, base;
before(async () => {
  server = createServer(async (req, res) => {
    try {
      let file = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
      if (file !== root && !file.startsWith(root + sep)) throw new Error('Invalid path');
      if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
      const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp' };
      res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream');
      res.end(await readFile(file));
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({ executablePath: process.env.P2_BROWSER_EXECUTABLE || undefined, headless: true });
});
after(async () => { await browser?.close(); await new Promise(resolve => server?.close(resolve)); });

for (const path of ['/', '/en/', '/az/']) {
  for (const width of [1440, 390, 320]) {
    test('decorative footer remains usable: ' + path + ' @ ' + width, async t => {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'no-preference' });
      t.after(() => context.close());
      await context.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
      const page = await context.newPage();
      await page.goto(base + path);
      const cookie = page.locator('[data-cookie-reject]');
      if (await cookie.isVisible()) await cookie.click();
      const footer = page.locator('#colophon');
      const watermark = footer.locator('.qcte-watermark');
      assert.equal(await watermark.getAttribute('aria-hidden'), 'true');
      assert.equal(await watermark.locator('span').count(), 2);
      assert.deepEqual(await watermark.locator('span').allTextContents(), ['QCT COMMERCE', 'QCT COMMERCE']);
      assert.equal(await watermark.evaluate(el => getComputedStyle(el).pointerEvents), 'none');
      const motion = await watermark.locator('.qcte-watermark__track').evaluate(el => {
        const a = el.getAnimations()[0], style = getComputedStyle(el);
        const spans = [...el.children].map(s => s.getBoundingClientRect().width);
        const frame = () => new DOMMatrix(getComputedStyle(el).transform).m41;
        a.pause(); a.currentTime = 0; const first = frame();
        a.currentTime = 11000; const halfway = frame();
        a.currentTime = 21999; const end = frame();
        return {
          duration: style.animationDuration, timing: style.animationTimingFunction,
          iteration: style.animationIterationCount, width: el.getBoundingClientRect().width,
          spans, first, halfway, end
        };
      });
      assert.equal(motion.duration, '22s');
      assert.equal(motion.timing, 'linear');
      assert.equal(motion.iteration, 'infinite');
      assert.ok(Math.abs(motion.spans[0]-motion.spans[1]) < 1);
      assert.ok(Math.abs(motion.first) < 1 && Math.abs(motion.halfway + motion.width/4) < 1 && Math.abs(motion.end + motion.width/2) < 1);
      const cta = footer.locator('.qcte-desk__button');
      await cta.scrollIntoViewIfNeeded();
      assert.ok(await cta.isVisible());
      assert.ok(await cta.getAttribute('href'));
      assert.ok(await cta.evaluate(el => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(r.x+r.width/2, r.y+r.height/2);
        return el === hit || el.contains(hit);
      }));
      assert.equal(await footer.locator('.qcte-bottom__legal a').count(), 4);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1));
      if (width < 650) {
        const button = footer.locator('.qcte-grid nav button').first();
        await button.click();
        assert.equal(await button.getAttribute('aria-expanded'), 'true');
        await button.click();
        assert.equal(await button.getAttribute('aria-expanded'), 'false');
      }
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await watermark.locator('.qcte-watermark__track').evaluate(el => getComputedStyle(el).animationName), 'none');
      assert.ok(await watermark.isVisible());
    });
  }
}
