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
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ executablePath: process.env.P2_BROWSER_EXECUTABLE || undefined, headless: true });
});
after(async () => { await browser?.close(); await new Promise(resolve => server?.close(resolve)); });

async function pageFor(t, path, viewport, reducedMotion='no-preference') {
  const context = await browser.newContext({ viewport, reducedMotion });
  t.after(() => context.close());
  await context.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
  const page = await context.newPage();
  await page.goto(base + path);
  const cookie = page.locator('[data-cookie-reject]');
  if (await cookie.isVisible()) await cookie.click();
  await page.evaluate(() => document.fonts.ready);
  return page;
}

for (const path of ['/', '/en/', '/az/', '/web-tasarim/']) {
  test(`floating navbar preserves flow and pins tightly after scrolling: ${path}`, async t => {
    const page = await pageFor(t, path, { width: 1440, height: 900 });
    const shell = page.locator('#masthead .site-header__inner');
    const first = await shell.boundingBox();
    const initial = await page.locator('#primary').evaluate(el => el.getBoundingClientRect().top + scrollY);
    await page.evaluate(() => scrollTo({top:1800,behavior:'instant'}));
    const readShell = () => shell.evaluate(el => ({ top: el.getBoundingClientRect().top, height: el.getBoundingClientRect().height }));
    await page.waitForFunction((height) => {
      const r = document.querySelector('#masthead .site-header__inner').getBoundingClientRect();
      return r.top >= 4 && r.top <= 8 && r.height < height - 4;
    }, first.height, {timeout:6000});
    const down = await readShell();
    assert.ok(await page.evaluate(()=>scrollY>innerHeight), path + ': actual scroll beyond initial hero');
    assert.equal(await page.locator('#masthead').evaluate(el => getComputedStyle(el).position), 'sticky');
    assert.ok(down.top >= 4 && down.top <= 8, path + ': scrolled gap is 4–8 px');
    assert.ok(down.height < first.height - 4, path + ': compact on down');
    await page.evaluate(() => scrollTo({top:1200,behavior:'instant'}));
    await page.waitForFunction((height) => {
      const r = document.querySelector('#masthead .site-header__inner').getBoundingClientRect();
      return r.top >= 4 && r.top <= 8 && r.height >= height - 2;
    }, first.height, {timeout:6000});
    const up = await readShell();
    assert.ok(up.top >= 4 && up.top <= 8, path + ': upwards still close to top');
    assert.ok(up.height >= first.height - 2, path + ': expands on up');
    assert.equal(await page.locator('#primary').evaluate(el => el.getBoundingClientRect().top + scrollY), initial, 'document layout never changes');
    await page.close();
  });
}

for (const path of ['/', '/en/', '/az/']) {
  test(`desktop services show local artwork and close with keyboard: ${path}`, async t => {
    const page = await pageFor(t, path, { width: 1440, height: 900 });
    const toggle = page.locator('.primary-menu [data-submenu-toggle]').first();
    await toggle.hover();
    await page.waitForFunction(() => document.querySelector('.qct-mega-flyout').getBoundingClientRect().height > 100);
    const panel = page.locator('.qct-mega-flyout');
    const picture = panel.locator('[data-glass-art] img.is-active');
    await picture.waitFor({state:'visible'});
    assert.ok(await picture.isVisible(), 'right-hand visual');
    const box = await panel.boundingBox(), shell = await page.locator('#masthead .site-header__inner').boundingBox();
    assert.ok(Math.abs(box.x-shell.x) <= 2 && Math.abs(box.width-shell.width)<=2, 'flyout uses full glass shell width');
    const links = panel.locator('.qct-mega-item');
    await links.first().hover();
    await page.waitForFunction(() => document.querySelector('[data-glass-art] img.is-active')?.complete);
    const first = await picture.getAttribute('src');
    await links.nth(1).hover();
    await page.waitForFunction((src) => document.querySelector('[data-glass-art] img.is-active')?.getAttribute('src') !== src, first);
    assert.notEqual(await panel.locator('[data-glass-art] img.is-active').getAttribute('src'), first);
    await links.nth(1).focus();
    await page.keyboard.press('Escape');
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
    assert.ok(await toggle.evaluate(el=>el===document.activeElement), 'Escape restores trigger');
    assert.equal(await panel.getAttribute('inert'),'');
    await page.close();
  });
  test(`mobile glass panel keeps service routes and little artwork: ${path}`, async t => {
    const page = await pageFor(t, path, { width: 390, height: 844 }, 'reduce');
    await page.locator('[data-qctm-toggle]').click();
    const panel = page.locator('[data-qctm-panel]');
    const box = await panel.boundingBox();
    assert.ok(box && box.x>=4 && box.x+box.width<=386, 'floating mobile panel fits viewport');
    await panel.locator('[data-qctm-group-toggle]').first().click();
    const links = panel.locator('[data-qctm-group-panel]').first().locator('a');
    assert.equal(await links.count(),12,'all service destinations remain');
    assert.equal(await links.locator('img').count(),12,'small artwork for every service');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.keyboard.press('Escape');
    assert.equal(await panel.getAttribute('aria-hidden'),'true');
    await page.close();
  });
}

test('the moving indicator cannot expand the document when desktop navigation becomes mobile', async t => {
  for (const path of ['/calismalar/', '/en/location/azerbaijan/', '/az/isler/']) {
    const page = await pageFor(t, path, {width:1536,height:940}, 'reduce');
    assert.equal(await page.locator('[data-glass-indicator]').evaluate(el=>el.classList.contains('is-visible')),true);
    for (const width of [390,1024,320,1536]) {
      await page.setViewportSize({width,height:800});
      const dimensions=await page.evaluate(()=>({viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,indicator:document.querySelector('[data-glass-indicator]').getBoundingClientRect().toJSON()}));
      assert.ok(dimensions.scrollWidth<=width+1, path+' resize '+width+': '+JSON.stringify(dimensions));
    }
    await page.close();
  }
});
