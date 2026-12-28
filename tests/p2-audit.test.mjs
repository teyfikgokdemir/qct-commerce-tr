import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

// Run `npm run build` first. Uses real built pages; never sends leads or analytics.
const root = resolve('dist');
test('ecosystem links provide mobile touch targets and visible keyboard focus in all locales', async t => {
  for (const path of ['/hakkimizda/', '/en/about/', '/az/haqqimizda/']) {
    const page = await pageFor(t, path);
    const links = page.locator('.ecosystem__list a');
    assert.equal(await links.count(), 5);
    for (let i = 0; i < 5; i++) {
      const link = links.nth(i);
      assert.ok((await link.boundingBox()).height >= 44, `${path}: touch target`);
      await link.focus();
      await page.waitForFunction(() => { const r = document.activeElement.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
      const state = await link.evaluate(el => ({ outline: getComputedStyle(el).outlineStyle, top: el.getBoundingClientRect().top, bottom: el.getBoundingClientRect().bottom }));
      assert.notEqual(state.outline, 'none', `${path}: visible focus`);
      assert.ok(state.top >= 0 && state.bottom <= 844, `${path}: focus in viewport`);
    }
    await page.close();
  }
});
let server, browser, base;
before(async () => {
  server = createServer(async (req, res) => {
    try {
      let file = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
      if (file !== root && !file.startsWith(root + sep)) throw new Error('Invalid path');
      if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
      const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mp4': 'video/mp4', '.svg': 'image/svg+xml' };
      res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream');
      res.end(await readFile(file));
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
  const channel = process.env.P2_BROWSER_CHANNEL || (process.platform === 'win32' ? 'chrome' : undefined);
  browser = await chromium.launch({ channel, executablePath: process.env.P2_BROWSER_EXECUTABLE || undefined, headless: true });
});
after(async () => { await browser?.close(); await new Promise(resolve => server?.close(resolve)); });

async function pageFor(t, path = '/', options = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, ...options });
  t.after(() => context.close());
  await context.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
  const page = await context.newPage();
  await page.goto(base + path);
  return page;
}
test('homepage integration ribbon uses the cream and cherry palette with readable hover and keyboard focus', async t => {
  const luminance = color => {
    const rgb = color.match(/\d+(?:\.\d+)?/g).slice(0, 3).map(Number).map(v => {
      const x = v / 255;
      return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };
  const contrast = (a, b) => (Math.max(luminance(a), luminance(b)) + 0.05) / (Math.min(luminance(a), luminance(b)) + 0.05);
  for (const path of ['/', '/en/', '/az/']) {
    const page = await pageFor(t, path, { viewport: { width: 1920, height: 900 }, reducedMotion: 'reduce' });
    const item = page.locator('.qct-ecosystem .qct-marquee-group').first().locator('.qct-marquee-item', { hasText: 'PayTR' });
    const ribbon = await page.locator('.qct-ecosystem').evaluate(el => ({ image: getComputedStyle(el).backgroundImage, title: getComputedStyle(el.querySelector('.qct-section-label')).color, lead: getComputedStyle(el.querySelector('.qct-ecosystem-head > span')).color }));
    assert.match(ribbon.image, /linear-gradient.*rgb\(247, 243, 236\)/, `${path}: cream ribbon backdrop`);
    assert.ok(contrast(ribbon.title, 'rgb(239, 231, 220)') >= 4.5, `${path}: ribbon heading contrast`);
    assert.ok(contrast(ribbon.lead, 'rgb(239, 231, 220)') >= 4.5, `${path}: ribbon lead contrast`);
    await item.scrollIntoViewIfNeeded();
    const colors = () => item.evaluate(el => ({ background: getComputedStyle(el).backgroundColor, border: getComputedStyle(el).borderTopColor, label: getComputedStyle(el.querySelector('small')).color, name: getComputedStyle(el.querySelector('strong')).color, focus: getComputedStyle(el).outlineStyle }));
    // The previous Titanium hover used blue for both the surface and category text.
    await item.hover();
    await page.waitForFunction(el => getComputedStyle(el).backgroundColor === 'rgb(244, 228, 230)', await item.elementHandle());
    const hover = await colors();
    assert.equal(hover.border, 'rgb(180, 35, 60)', path);
    assert.ok(contrast(hover.label, hover.background) >= 4.5, `${path}: category hover contrast`);
    assert.ok(contrast(hover.name, hover.background) >= 4.5, `${path}: name hover contrast`);
    await page.mouse.move(5, 5);
    await page.keyboard.press('Tab');
    await item.focus();
    await page.waitForFunction(el => el.matches(':focus-visible'), await item.elementHandle());
    await page.waitForFunction(el => getComputedStyle(el).backgroundColor === 'rgb(244, 228, 230)', await item.elementHandle());
    const focused = await colors();
    assert.notEqual(focused.focus, 'none', path);
    assert.ok(contrast(focused.label, focused.background) >= 4.5, `${path}: category focus contrast`);
    await page.close();
  }
});

test('footer legal and utility links retain the cherry accent on desktop and mobile', async t => {
  for (const path of ['/', '/en/', '/az/']) {
    for (const viewport of [{ width: 1536, height: 940 }, { width: 390, height: 844 }]) {
      const page = await pageFor(t, path, { viewport, reducedMotion: 'reduce' });
      const reject = page.locator('[data-cookie-reject]');
      if (await reject.isVisible()) await reject.click();
      const legal = page.locator('.qcte-bottom__legal a').first();
      await legal.hover();
      await page.waitForFunction(el => getComputedStyle(el).color === 'rgb(255, 170, 180)', await legal.elementHandle());
      await page.mouse.move(3, 3);
      await page.keyboard.press('Tab');
      await legal.focus();
      await page.waitForFunction(el => el.matches(':focus-visible') && getComputedStyle(el).outlineColor === 'rgb(255, 170, 180)', await legal.elementHandle());
      const utilities = page.locator('.qcte-utility__links a');
      if (path === '/en/') assert.equal(await utilities.count(), 0, 'English footer has no utility row');
      else {
        assert.ok(await utilities.count() > 0, `${path}: utility links`);
        const utility = utilities.first();
        await utility.hover();
        await page.waitForFunction(el => getComputedStyle(el).borderTopColor === 'rgba(238, 120, 144, 0.42)', await utility.elementHandle());
      }
      await page.close();
    }
  }
});

async function message(page) {
  return new URL(await page.locator('[data-whatsapp]').getAttribute('href')).searchParams.get('text');
}
async function screenshot(page, name) {
  if (process.env.P2_SCREENSHOT_DIR) await page.screenshot({ path: resolve(process.env.P2_SCREENSHOT_DIR, name + '.png'), animations: 'disabled' });
}
async function assertNoHorizontalOverflow(page, path) {
  const measurement = await page.evaluate(() => {
    const viewportWidth = innerWidth;
    const selector = element => {
      if (element.id) return `#${element.id}`;
      const classes = typeof element.className === 'string' ? element.className.trim().split(/\s+/).filter(Boolean).slice(0, 2) : [];
      return `${element.tagName.toLowerCase()}${classes.map(name => `.${name}`).join('')}`;
    };
    const overflow = [...document.body.querySelectorAll('*')].map(element => {
      const rect = element.getBoundingClientRect();
      return { selector: selector(element), left: Math.round(rect.left), right: Math.round(rect.right), scrollWidth: element.scrollWidth, clientWidth: element.clientWidth, position: getComputedStyle(element).position };
    }).filter(item => item.right > viewportWidth || item.left < 0 || item.scrollWidth > item.clientWidth).slice(0, 24);
    return { scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, viewportWidth, overflow };
  });
  if (measurement.scrollWidth > measurement.viewportWidth) {
    const isolation = await page.evaluate(() => {
      const width = () => document.documentElement.scrollWidth;
      const baseline = width();
      const cases = [
        ['az-main-platform-section', '.qct-v2 > .qct-ecosystem'],
        ['az-platform-marquee', '.qct-v2 .qct-marquee'],
        ['az-platform-track', '.qct-v2 .qct-marquee-track'],
        ['az-new-edge-section', '.qct-v2 > .qct-edge'],
        ['az-mobile-menu', '#qctm-panel'],
      ];
      const sections = [...document.querySelectorAll('.qct-v2 > section')];
      const results = [];
      const check = (label, element) => {
        if (!element) return;
        const before = element.style.display;
        element.style.setProperty('display', 'none', 'important');
        const after = width();
        element.style.display = before;
        results.push({ label, widthWithout: after, improvement: baseline - after });
      };
      for (const [label, selector] of cases) check(label, document.querySelector(selector));
      for (let i = 0; i < sections.length; i++) check('section-' + i + ':' + sections[i].className, sections[i]);
      return { baseline, results };
    });
    console.error('HORIZONTAL_OVERFLOW_ISOLATION ' + path + ' ' + JSON.stringify(isolation));
  }
  assert.equal(measurement.scrollWidth <= measurement.viewportWidth, true, `Horizontal overflow on ${path}: ${JSON.stringify(measurement)}`);
}

test('premium infrastructure routes have reciprocal language alternatives, self canonicals and mobile-safe layouts', async t => {
  const routes = [
    { path: '/yeni-nesil-web-altyapisi/', lang: 'tr-TR', alternates: ['/yeni-nesil-web-altyapisi/', '/en/next-generation-web-foundation/', '/az/yeni-nesil-veb-infrastrukturu/'] },
    { path: '/en/next-generation-web-foundation/', lang: 'en', alternates: ['/yeni-nesil-web-altyapisi/', '/en/next-generation-web-foundation/', '/az/yeni-nesil-veb-infrastrukturu/'] },
    { path: '/az/yeni-nesil-veb-infrastrukturu/', lang: 'az-AZ', alternates: ['/yeni-nesil-web-altyapisi/', '/en/next-generation-web-foundation/', '/az/yeni-nesil-veb-infrastrukturu/'] },
  ];
  for (const route of routes) {
    const page = await pageFor(t, route.path);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), `https://qctcommerce.com${route.path}`);
    assert.equal(await page.locator(`link[rel="alternate"][hreflang="${route.lang}"]`).getAttribute('href'), `https://qctcommerce.com${route.path}`);
    for (const alternate of route.alternates) assert.equal(await page.locator(`link[rel="alternate"][hreflang]:not([hreflang="x-default"])[href="https://qctcommerce.com${alternate}"]`).count(), 1, `Missing alternate ${alternate}`);
    await assertNoHorizontalOverflow(page, route.path);
  }
});

test('premium infrastructure is discoverable in every service index and gets a scope-only calculator quote', async t => {
  for (const [path, href] of [['/hizmetler/', '/yeni-nesil-web-altyapisi/'], ['/en/services/', '/en/next-generation-web-foundation/'], ['/az/xidmetler/', '/az/yeni-nesil-veb-infrastrukturu/']]) {
    const page = await pageFor(t, path);
    assert.equal(await page.locator(`main a[href="${href}"]`).count(), 1, `Missing premium-service link in content on ${path}`);
  }
  for (const [path, href, expectedTotal, expectedMessage, serviceSelector, totalSelector, whatsappSelector] of [
    ['/', '/yeni-nesil-web-altyapisi/', 'Özel teklif', 'özel teklif talep ediyorum', '[data-service]', '[data-total]', '[data-whatsapp]'],
    ['/en/', '/en/next-generation-web-foundation/', 'Custom quote', 'scoped proposal', '[data-service]', '[data-total]', '[data-whatsapp]'],
    ['/az/', '/az/yeni-nesil-veb-infrastrukturu/', 'Xüsusi təklif', 'xüsusi təklif', '[data-az-service]', '[data-az-total]', '[data-az-whatsapp]'],
  ]) {
    const page = await pageFor(t, path);
    assert.equal(await page.locator('.qct-edge').count(), 1, `Missing QCT EDGE launch section on ${path}`);
    assert.equal(await page.locator(`.qct-edge a[href="${href}"]`).count(), 1, `Missing QCT EDGE service link on ${path}`);
    assert.equal(await page.locator('.qct-edge').getByText(path === '/en/' ? 'PERFORMANCE' : 'Performans', { exact: true }).count(), 1);
    assert.equal(await page.locator('.qct-edge').getByText(path === '/en/' ? 'VISIBILITY' : 'Görünürlük', { exact: true }).count(), 1);
    assert.equal(await page.locator('.qct-edge').getByText(path === '/en/' ? 'COMMERCE' : path === '/az/' ? 'Ticarət' : 'Ticaret', { exact: true }).count(), 1);
    assert.equal(await page.locator('.qct-edge').getByText(/34[.,]900/).count(), 0, `Unapproved price claim on ${path}`);
    await page.locator(serviceSelector).selectOption('premium-infrastructure');
    assert.equal(await page.locator(totalSelector).textContent(), expectedTotal);
    const whatsappMessage = new URL(await page.locator(whatsappSelector).getAttribute('href')).searchParams.get('text');
    assert.ok(whatsappMessage.includes(expectedMessage));
    const sourceLabel = path.startsWith('/en/') ? 'Source' : path.startsWith('/az/') ? 'Mənbə' : 'Kaynak';
    assert.ok(whatsappMessage.endsWith('\n\n' + sourceLabel + ': qctcommerce.com'));
    await assertNoHorizontalOverflow(page, path);
  }
});


test('QCT EDGE is accessible from primary top-level navigation and mobile menu across all locales, replacing About', async t => {
  const links = [
    ['/yeni-nesil-web-altyapisi/', 'QCT EDGE'],
    ['/en/next-generation-web-foundation/', 'QCT EDGE'],
    ['/az/yeni-nesil-veb-infrastrukturu/', 'QCT EDGE'],
  ];
  for (const [route, label] of links) {
    const page = await pageFor(t, route);
    const desktop = page.locator(`#masthead .desktop-only-menu .primary-menu > li > a[href="${route}"]`);
    const mobile = page.locator(`#qctm-panel .qctm-primary a[href="${route}"]`);
    assert.equal(await desktop.count(), 1, route + ' desktop primary QCT EDGE link');
    assert.equal(await mobile.count(), 1, route + ' mobile primary QCT EDGE link');
    assert.match(await desktop.textContent(), /QCT EDGE/);
    assert.equal(await desktop.getAttribute('aria-current'), 'page', route + ' desktop active state');
    assert.equal(await mobile.getAttribute('aria-current'), 'page', route + ' mobile active state');
    const subLink = page.locator(`#masthead .desktop-only-menu .sub-menu a[href="${route}"]`);
    assert.equal(await subLink.count(), 0, route + ' must not be in Services sub-menu');
    const aboutInHeader = page.locator(`#masthead .desktop-only-menu .primary-menu a[href*="hakkimizda"], #masthead .desktop-only-menu .primary-menu a[href*="haqqimizda"], #masthead .desktop-only-menu .primary-menu a[href$="/about/"]`);
    assert.equal(await aboutInHeader.count(), 0, route + ' About must be removed from header primary menu');
  }
});

test('QCT EDGE home, pricing and service agree on the Türkiye campaign in TR and EN', async t => {
  const cases = [
    {home:'/',pricing:'/fiyatlar/',detail:'/yeni-nesil-web-altyapisi/',gift:'3 AY DİNAMİK SEO HEDİYE',prices:['24.900 TL','49.900 TL','74.900 TL'],scope:/onaylanan Türkiye QCT EDGE projelerinde/},
    {home:'/en/',pricing:'/en/pricing/',detail:'/en/next-generation-web-foundation/',gift:'3 MONTHS OF DYNAMIC SEO INCLUDED',prices:['24,900 TL','49,900 TL','74,900 TL'],scope:/projects in Türkiye approved in writing/},
  ];
  for (const item of cases) {
    const home = await pageFor(t, item.home);
    const banner = await home.locator('.qct-edge-launch').textContent();
    assert.ok(banner.includes(item.prices[0]), item.home+' starting price');
    assert.ok(banner.includes(item.gift), item.home+' gift');
    const pricing = await pageFor(t, item.pricing);
    assert.match(await pricing.locator('.qct-pricing-edge-card__price').textContent(), /24[.,]900 TL/);
    const page = await pageFor(t, item.detail);
    const cards = page.locator('.premium-launch__plan');
    assert.equal(await cards.count(), 3, item.detail+' package count');
    assert.deepEqual(await cards.locator('.premium-launch__price').allTextContents(), item.prices);
    const offer = await page.locator('.premium-launch').textContent();
    for (const name of ['QCT EDGE Start','QCT EDGE Pro','QCT EDGE Business']) assert.ok(offer.includes(name), item.detail+' '+name);
    assert.match(offer, /(?:%20|20%)/, item.detail+' Türkiye VAT rate in terms');
    assert.ok(offer.includes(item.gift), item.detail+' gift');
    assert.match(offer, item.scope);
    assert.equal(await cards.locator('a[href^="https://wa.me/"]').count(), 3);
    await assertNoHorizontalOverflow(page, item.detail);
  }
});

test('Azerbaijani QCT EDGE uses written AZN offers without a fixed price or gift', async t => {
  const detail = '/az/yeni-nesil-veb-infrastrukturu/';
  for (const [path,selector] of [
    ['/az/', '.qct-edge-launch'],
    ['/az/qiymetler/', '.qct-pricing-edge-card'],
    [detail, '.premium-launch'],
  ]) {
    const page = await pageFor(t, path);
    const offer = await page.locator(selector).textContent();
    assert.match(offer, /AZN ilə təklif/, path);
    assert.match(offer, /yazılı AZN təklifi/, path);
    assert.match(offer, /SEO hədiyyəsi (?:bu təklifə )?daxil deyil/, path);
    assert.doesNotMatch(offer, /\b\d[\d.,]*\s*(?:AZN|TL)\b|3\s*ay|pulsuz/i, path);
    await assertNoHorizontalOverflow(page, path);
    if (path === detail) {
      assert.equal(await page.locator('.premium-launch__plan a[href^="https://wa.me/"]').count(), 3);
      const answer = await page.locator('.premium-faq').textContent();
      assert.match(answer, /yazılı AZN təklifində/);
      assert.doesNotMatch(answer, /24[.,]900|1[.,]490/);
    } else {
      assert.equal(await page.locator(selector === '.qct-edge-launch' ? '.qct-edge a[href="'+detail+'"]' : selector+' a[href="'+detail+'"]').count(), 1);
    }
    if (path === '/az/qiymetler/') {
      const toast = await page.locator('#qct-edge-toast').textContent();
      assert.match(toast, /yazılı AZN təklifi/);
      assert.doesNotMatch(toast, /pulsuz|hədiyyə/i);
      assert.match(await page.locator('.qct-price-rows').first().textContent(), /1\.490 AZN/, 'ordinary service stay-price');
    }
  }
});

test('Azerbaijani calculator adds the advertised 290 AZN for SEO Care', async t => {
  const page = await pageFor(t, '/az/');
  await page.locator('[data-az-service]').selectOption('corporate');
  assert.match(await page.locator('[data-az-total]').textContent(), /690 AZN/);
  const addon = page.getByLabel(/SEO Care.*290 AZN/);
  await addon.check();
  assert.match(await page.locator('[data-az-total]').textContent(), /980 AZN/);
  const draft = new URL(await page.locator('[data-az-whatsapp]').getAttribute('href')).searchParams.get('text');
  assert.match(draft, /980 AZN/);
  await addon.uncheck();
  assert.match(await page.locator('[data-az-total]').textContent(), /690 AZN/);
});

test('TR and AZ desktop header keeps its CTA within the viewport', async t => {
  for (const path of ['/', '/fiyatlar/', '/calismalar/', '/az/', '/az/qiymetler/', '/az/isler/']) {
    const page = await pageFor(t, path, { viewport: { width: 1024, height: 820 } });
    await page.evaluate(() => document.fonts.ready);
    const box = await page.locator('#masthead .qct-header-cta').boundingBox();
    assert.ok(box && box.x >= 0 && box.x + box.width <= 1024, path+' header CTA is fully visible');
    await assertNoHorizontalOverflow(page, path);
    await page.close();
  }
});

test('EN and AZ quote drafts carry the selected scope without sending', async t => {
  const en = await pageFor(t, '/en/');
  await en.locator('[data-service]').selectOption('ecommerce');
  await en.locator('[data-platform]').selectOption('shopify');
  await en.locator('[data-products]').selectOption('10');
  await en.getByLabel(/Merchant Center/).check();
  const enDraft=await message(en);
  assert.match(enDraft,/Platform: Shopify/);
  assert.match(enDraft,/Add-ons: Merchant Center/);
  assert.match(enDraft,/28\.800 TL/);

  const az = await pageFor(t, '/az/');
  await az.locator('[data-az-service]').selectOption('ecommerce');
  await az.locator('[data-az-platform]').selectOption({label:'Shopify'});
  await az.locator('[data-az-products]').selectOption('10');
  await az.locator('[data-az-language]').selectOption('190');
  await az.getByLabel(/SEO Care.*290 AZN/).check();
  const azDraft = () => az.locator('[data-az-whatsapp]').getAttribute('href')
    .then(href => new URL(href).searchParams.get('text'));
  assert.match(await azDraft(),/Platforma: Shopify/);
  assert.match(await azDraft(),/Dil: \+ 1 əlavə dil/);
  assert.match(await azDraft(),/Əlavə xidmətlər: SEO Care/);
  assert.match(await azDraft(),/1[,.]670 AZN/);
  await az.locator('[data-az-service]').selectOption('premium-infrastructure');
  assert.doesNotMatch(await azDraft(), /290 AZN|1[,.]670 AZN/);
});

test('EN quote calculator never stacks the two overlapping visibility add-ons', async t => {
  const page = await pageFor(t, '/en/');
  await page.locator('[data-service]').selectOption('corporate');
  const technical = page.getByLabel(/Technical SEO — standalone/);
  const broader = page.getByLabel(/includes basic technical SEO/);
  await technical.check();
  assert.match(await page.locator('[data-total]').textContent(), /18\.800 TL/);
  await broader.check();
  assert.equal(await technical.isChecked(), false);
  assert.match(await page.locator('[data-total]').textContent(), /20\.800 TL/);
  assert.doesNotMatch(await message(page), /Technical SEO — standalone|24\.700/);
  await technical.check();
  assert.equal(await broader.isChecked(), false);
  assert.match(await message(page), /18\.800 TL/);
});

test('AZ quote calculator clears and disables only the add-on matching the base service', async t => {
  const page = await pageFor(t, '/az/');
  const service = page.locator('[data-az-service]');
  const total = page.locator('[data-az-total]');
  const draft = () => page.locator('[data-az-whatsapp]').getAttribute('href')
    .then(href => new URL(href).searchParams.get('text'));
  for (const [base, matching, amount, display] of [
    ['visibility', /SEO Care.*290 AZN/, '290', /SEO Care aylıq başlanğıc/],
    ['whatsapp', /WhatsApp satış axını.*190 AZN/, '190', /Əlavə xidmətlər: WhatsApp satış axını/],
  ]) {
    await service.selectOption('corporate');
    const addon = page.getByLabel(matching);
    assert.equal(await addon.isEnabled(), true);
    await addon.check();
    await service.selectOption(base);
    assert.equal(await addon.isChecked(), false);
    assert.equal(await addon.isDisabled(), true);
    assert.equal(await total.textContent(), amount+' AZN-dən');
    assert.doesNotMatch(await draft(), display);
  }
  await service.selectOption('corporate');
  await page.getByLabel(/SEO Care.*290 AZN/).check();
  assert.match(await total.textContent(), /980 AZN/);
  assert.match(await draft(), /980 AZN/);
});

test('Azerbaijani contact actions reach WhatsApp and email instead of reloading the same page', async t => {
  const page = await pageFor(t, '/az/elaqe/');
  const main = page.locator('main');
  assert.equal(await main.locator('a[href="/az/elaqe/"]').count(), 0);
  assert.equal(await main.locator('a[href="mailto:info@qctcommerce.com"]').count(), 1);
  for (const cta of ['.az-page-actions .button--primary', '.az-page-cta .button--primary']) {
    assert.match(await main.locator(cta).getAttribute('href'), /^https:\/\/wa\.me\/908502410889\?/);
  }
});

test('QCT EDGE editorial design keeps offer, value strip and service journey usable on mobile and desktop', async t => {
  const routes = [
    { home: '/', detail: '/yeni-nesil-web-altyapisi/' },
    { home: '/en/', detail: '/en/next-generation-web-foundation/' },
    { home: '/az/', detail: '/az/yeni-nesil-veb-infrastrukturu/' },
  ];
  for (const route of routes) {
    const home = await pageFor(t, route.home);
    assert.equal(await home.locator('.qct-edge-topline').count(), 1, route.home + ' editorial heading');
    assert.equal(await home.locator('.qct-edge-grid > .qct-edge-story').count(), 1, route.home + ' text panel');
    assert.equal(await home.locator('.qct-edge-grid > .qct-edge-launch').count(), 1, route.home + ' offer card');
    assert.equal(await home.locator('.qct-edge > .qct-shell > .qct-edge-benefits article').count(), 3, route.home + ' value strip');
    await assertNoHorizontalOverflow(home, route.home);

    const page = await pageFor(t, route.detail);
    assert.equal(await page.locator('h1#edge-detail-title').count(), 1);
    assert.equal(await page.locator('.premium-hero__steps li').count(), 3);
    assert.equal(await page.locator('.premium-grid article').count(), 4);
    assert.equal(await page.locator('.premium-process__grid article').count(), 4);
    assert.equal(await page.locator('.premium-card-index, .premium-process__number, .premium-hero__number').count(), 0,
      route.detail + ' numbered cards must be absent');
    assert.equal(await page.locator('.premium-launch__plan').count(), 3);
    assert.equal(await page.locator('.premium-hero a[href="#packages"]').count(), 1);
    assert.equal(await page.locator('.premium-final a[href^="https://wa.me/"]').count(), 1);
    await assertNoHorizontalOverflow(page, route.detail);

    const desktop = await pageFor(t, route.detail, { viewport: { width: 1440, height: 900 } });
    // The shared desktop header has its own unrelated overflow behavior in EN.
    // Guard the new EDGE content at desktop width without masking mobile page overflow above.
    const sectionPaddings = await desktop.evaluate(() => {
      const selectors = ['.premium-problem', '.premium-scope', '.premium-launch', '.premium-process', '.premium-faq-section'];
      return selectors.map(selector => ({
        selector,
        top: parseFloat(getComputedStyle(document.querySelector(selector)).paddingTop),
      }));
    });
    assert.ok(sectionPaddings.every(item => item.top <= 78),
      route.detail + ' excessive section spacing: ' + JSON.stringify(sectionPaddings));
    const desktopBounds = await desktop.evaluate(() => {
      const selectors = ['.premium-hero__copy', '.premium-hero__panel', '.premium-launch__plan', '.premium-process__grid'];
      return selectors.flatMap(selector => [...document.querySelectorAll(selector)].map(element => {
        const { left, right } = element.getBoundingClientRect();
        return { selector, left: Math.round(left), right: Math.round(right), viewport: innerWidth };
      }));
    });
    assert.ok(desktopBounds.length >= 6, route.detail + ' desktop elements missing');
    assert.ok(desktopBounds.every(b => b.left >= -1 && b.right <= b.viewport + 1),
      route.detail + ' EDGE desktop layout overflows: ' + JSON.stringify(desktopBounds));
  }
});

test('commercial SEO routes expose a connected, intent-specific internal link cluster', async t => {
  const cases = [
    { url: '/e-ticaret/', selector: '.qct-ecommerce-pathways__grid', links: ['/ikas-magaza-kurulumu/', '/shopify-magaza-kurulumu/', '/blog/ikas-mi-shopify-mi-2026/'] },
    { url: '/fiyatlar/', selector: '.qct-pricing-list', links: ['/ikas-magaza-kurulumu/', '/shopify-magaza-kurulumu/', '/blog/ikas-mi-shopify-mi-2026/'] },
    { url: '/ikas-magaza-kurulumu/', selector: '.qct-platform-checklist', links: ['/blog/ikas-fiyatlari-2026-kurulum-tema-seo-maliyetleri/', '/blog/ikas-mi-shopify-mi-2026/'] },
    { url: '/shopify-magaza-kurulumu/', selector: '.qct-platform-checklist', links: ['/blog/shopify-magaza-kurma-rehberi/', '/blog/ikas-mi-shopify-mi-2026/'] },
    { url: '/blog/ikas-mi-shopify-mi-2026/', selector: '.qct-article__topic-links', links: ['/blog/ikas-fiyatlari-2026-kurulum-tema-seo-maliyetleri/', '/blog/shopify-magaza-kurma-rehberi/'] },
    { url: '/blog/ikas-fiyatlari-2026-kurulum-tema-seo-maliyetleri/', selector: '.qct-article__topic-links', links: ['/blog/ikas-mi-shopify-mi-2026/', '/fiyatlar/'] },
    { url: '/blog/shopify-magaza-kurma-rehberi/', selector: '.qct-article__topic-links', links: ['/blog/ikas-mi-shopify-mi-2026/', '/shopify-magaza-kurulumu/'] },
  ];
  for (const { url, selector, links } of cases) {
    const page = await pageFor(t, url);
    const section = page.locator(selector);
    assert.equal(await section.count(), 1, `Missing internal-link cluster on ${url}`);
    for (const href of links) assert.equal(await section.locator(`a[href="${href}"]`).count(), 1, `Missing ${href} on ${url}`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Horizontal overflow on ${url}`);
  }
});

test('localized discovery entry points remain readable on mobile without sending a lead', async t => {
  for (const path of ['/seo-geo/', '/en/search-visibility/', '/az/seo-geo/', '/e-ticaret/', '/en/ecommerce/', '/az/e-ticaret/']) {
    const page = await pageFor(t, path, { viewport: { width: 360, height: 800 } });
    const block = page.locator('main [data-service-entry]');
    assert.equal(await block.count(), 1, path);
    const btn = block.locator('a[href^="https://wa.me/"]');
    const box = await btn.boundingBox();
    assert.ok(box && box.x >= 0 && box.x + box.width <= 361 && box.height >= 44, path + ' enquiry control placement');
    const draft = new URL(await btn.getAttribute('href')).searchParams.get('text');
    assert.match(draft, /(?:Kaynak|Source|Mənbə): qctcommerce\.com/);
    const bounds = await block.evaluate(el => ({ scroll: el.scrollWidth, width: el.clientWidth }));
    assert.ok(bounds.scroll <= bounds.width, path+' internal overflow');
    await page.close();
  }
});

test('ikas and Shopify service pages link to platform-prefilled calculator', async t => {
  for (const name of ['ikas', 'shopify']) {
    const page = await pageFor(t, name === 'ikas' ? '/ikas-magaza-kurulumu/' : '/shopify-magaza-kurulumu/');
    assert.equal(await page.locator(`a[href="/?platform=${name}#fiyat-hesapla"]`).count(), 2);
  }
});

test('platform-prefilled quote records exactly one completed interaction without fake leads', async t => {
  const page = await pageFor(t, '/?platform=ikas#fiyat-hesapla');
  await page.waitForFunction(() => typeof window.qctTrackEvent === 'function');
  // The production-only analytics runtime intentionally does not emit on localhost.
  // Spy on UI dispatch without hitting GA4 or weakening hostname protection.
  await page.evaluate(() => {
    window.__pricingTestEvents = [];
    window.qctTrackEvent = (name, params) => window.__pricingTestEvents.push({ name, params });
  });
  const eventCount = (name) => page.evaluate((eventName) =>
    (window.__pricingTestEvents || []).filter(item => item.name === eventName).length, name);
  assert.equal(await page.locator('[data-service]').inputValue(), 'ecommerce');
  assert.equal(await page.locator('[data-platform]').inputValue(), 'ikas');
  assert.equal(await eventCount('pricing_start'), 0);
  assert.equal(await eventCount('pricing_complete'), 0);
  await page.locator('[data-products]').selectOption('10');
  assert.equal(await eventCount('pricing_start'), 1);
  assert.equal(await eventCount('pricing_complete'), 1);
  await page.getByRole('checkbox', { name: 'Ek dil', exact: false }).check();
  await page.locator('[data-products]').selectOption('25');
  await page.locator('[data-platform]').selectOption('shopify');
  assert.equal(await eventCount('pricing_complete'), 1, 'Changes must not inflate completed pricing sessions');
  assert.equal(await eventCount('generate_lead'), 0, 'Completing the calculator is not a submitted lead');
  assert.ok((await message(page)).includes('Shopify'));
});

test('TR and EN project briefs default to inert controls with direct contact available', async t => {
  for (const path of ['/iletisim/', '/en/contact/']) {
    const page = await pageFor(t, path, { javaScriptEnabled: false });
    const form = page.locator('[data-lead-brief]');
    assert.ok(await form.locator('[data-brief-submit]').isDisabled());
    assert.equal(await form.locator('input[name], select[name]').count(), 0);
    assert.equal(await form.locator('[data-brief-field]').count(), 6);
    assert.equal(await page.locator('.qct-brief a[href^="https://wa.me/"]').count(), 1);
    await page.close();
  }
});

test('valid project brief opens one WhatsApp chat and never reports an unconfirmed lead', async t => {
  const page = await pageFor(t, '/iletisim/');
  await page.waitForFunction(() => typeof window.qctTrackEvent === 'function');
  await page.evaluate(() => {
    window.__briefTestEvents = [];
    window.__briefTestOpens = [];
    window.qctTrackEvent = (name, params) => window.__briefTestEvents.push({ name, params });
    window.open = (url, target, features) => {
      window.__briefTestOpens.push({ url, target, features });
      return null;
    };
  });

  const form = page.locator('[data-lead-brief]');
  const completionNames = ['form_submit', 'generate_lead', 'whatsapp_click'];
  const completionEvents = () => page.evaluate((names) =>
    (window.__briefTestEvents || []).filter((event) => names.includes(event.name)), completionNames);

  await form.evaluate((element) => element.requestSubmit());
  assert.deepEqual(await completionEvents(), [], 'invalid brief must emit no completion event');
  assert.equal(await page.evaluate(() => window.__briefTestOpens.length), 0, 'invalid brief must not open WhatsApp');

  await form.locator('[data-brief-field="business"]').selectOption({ index: 1 });
  await form.locator('[data-brief-field="platform"]').selectOption({ index: 1 });
  await form.locator('[data-brief-field="market"]').fill('Türkiye');
  await form.locator('[data-brief-field="priority"]').selectOption({ index: 1 });
  await form.locator('[data-brief-field="timeline"]').selectOption({ index: 1 });
  await form.evaluate((element) => element.requestSubmit());

  const events = await completionEvents();
  assert.deepEqual(events.map((event) => event.name), ['whatsapp_click'], 'A prepared chat is a click, not a submitted lead');
  for (const event of events) assert.deepEqual(event.params, { form_name: 'project_brief' });

  const opens = await page.evaluate(() => window.__briefTestOpens);
  assert.equal(opens.length, 1);
  assert.equal(opens[0].target, '_blank');
  assert.equal(opens[0].features, 'noopener,noreferrer');
  const openedUrl = new URL(opens[0].url);
  assert.equal(openedUrl.origin, 'https://wa.me');
  const brief = openedUrl.searchParams.get('text');
  for (const expected of ['kısa proje briefini doldurdum', 'Üretici', 'Mevcut platform yok', 'Türkiye', 'Yeni web sitesi / mağaza', 'Mümkün olan en kısa sürede']) {
    assert.ok(brief.includes(expected), `WhatsApp brief missing ${expected}`);
  }
});

test('Shopify and ikas pages explain the platform-specific setup steps and cost boundary', async t => {
  const scenarios = [
    {path:'/shopify-magaza-kurulumu/', title:'Shopify mağaza açma hazırlığı', faq:'Shopify mağaza kurulum süresi ne kadar?'},
    {path:'/ikas-magaza-kurulumu/', title:'ikas mağaza açma hazırlığı', faq:'ikas mağaza açmak için hangi bilgiler gerekiyor?'},
  ];
  for (const scenario of scenarios) {
    const page = await pageFor(t, scenario.path);
    assert.equal(await page.getByRole('heading',{name:scenario.title}).count(),1);
    assert.equal(await page.getByText(scenario.faq,{exact:true}).count(),1);
    assert.equal(await page.locator('.qct-platform-checklist a[href="/blog/ikas-mi-shopify-mi-2026/"]').count(),1);
    assert.equal(await page.locator('.qct-platform-checklist__cost').count(),1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true);
  }
});

test('Kocaeli and Istanbul location pages have distinct task-oriented local content, not fictitious office claims', async t => {
  for (const scenario of [
    {path:'/lokasyon/kocaeli/',title:'Kocaeli için üç somut dijital iş senaryosu',link:'/sektorler/uretici-sanayi-firmasi-web-sitesi/'},
    {path:'/lokasyon/istanbul/',title:'İstanbul işletmeleri için üç farklı başlangıç',link:'/blog/ikas-mi-shopify-mi-2026/'},
  ]) {
    const page = await pageFor(t, scenario.path);
    const area = page.locator('.qct-market-focus');
    assert.equal(await area.getByRole('heading',{name:scenario.title}).count(),1);
    assert.equal(await area.locator(`a[href="${scenario.link}"]`).count(),1);
    assert.equal(await area.locator('article').count(),3);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true);
  }
});

test('shopify deep link preselects the expected calculator option', async t => {
  const page = await pageFor(t, '/?platform=shopify#fiyat-hesapla');
  assert.equal(await page.locator('[data-service]').inputValue(), 'ecommerce');
  assert.equal(await page.locator('[data-platform]').inputValue(), 'shopify');
});

test('platform comparison offers direct quote and service routes', async t => {
  const page = await pageFor(t, '/blog/ikas-mi-shopify-mi-2026/');
  const section = page.locator('.qct-article__platform-guide');
  assert.equal(await section.count(), 1);
  for (const path of ['/ikas-magaza-kurulumu/', '/shopify-magaza-kurulumu/', '/?platform=ikas#fiyat-hesapla', '/?platform=shopify#fiyat-hesapla']) {
    assert.equal(await section.locator(`a[href="${path}"]`).count(), 1, `Missing link ${path}`);
  }
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
});

test('quote includes platform, product scope, every selected addon and current price', async t => {
  const page = await pageFor(t);
  await page.locator('[data-service]').selectOption('ecommerce');
  await page.locator('[data-platform]').selectOption('shopify');
  await page.locator('[data-products]').selectOption('10');
  for (const label of ['SEO + GEO', 'Merchant Center', 'GA4 + Search Console', 'Ek dil', 'Hız optimizasyonu']) {
    await page.getByRole('checkbox', { name: label, exact: false }).check();
  }
  assert.equal(await page.locator('[data-total]').textContent(), '44.080 TL’den');
  const text = await message(page);
  for (const expected of ['Yeni e-ticaret sitesi', 'Shopify', '1–10 ürün', 'SEO + GEO', 'Merchant Center', 'GA4 + Search Console', 'Ek dil', 'Hız optimizasyonu', '44.080 TL']) {
    assert.ok(text.includes(expected), `Missing quote detail: ${expected}`);
  }
  await page.getByRole('checkbox', { name: 'Teknik SEO — bağımsız', exact: false }).check();
  await page.getByRole('checkbox', { name: 'Ek dil', exact: false }).uncheck();
  const changed = await message(page);
  assert.ok(changed.includes('Teknik SEO — bağımsız çalışma'));
  assert.ok(!changed.includes('SEO + GEO'));
  assert.ok(!changed.includes('Ek dil'));
  assert.equal(await page.locator('[data-total]').textContent(), '37.180 TL’den');
});

for (const path of ['/', '/en/']) {
  test(`mobile cost exclusions stay visible and inside calculator: ${path}`, async t => {
    const page = await pageFor(t, path, { viewport: { width: 320, height: 740 } });
    const note = page.locator('.qct-external-cost-note');
    assert.equal(await note.isVisible(), true);
    const [box, calculator] = await Promise.all([note.boundingBox(), page.locator('.qct-calculator').boundingBox()]);
    assert.ok(box.x >= calculator.x && box.x + box.width <= calculator.x + calculator.width + 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.locator('[data-cookie-reject]').click();
    await note.scrollIntoViewIfNeeded();
    if (path === '/') await screenshot(page, 'qct-p2-mobile-calculator');
  });
}

for (const path of ['/', '/en/', '/az/']) {
  test(`mobile menu traps focus, blocks background, restores trigger: ${path}`, async t => {
    const page = await pageFor(t, path);
    const toggle = page.locator('[data-qctm-toggle]');
    const panel = page.locator('[data-qctm-panel]');
    await page.locator('footer').evaluate(el => { el.inert = true; });
    await toggle.click();
    assert.equal(await panel.getAttribute('aria-modal'), 'true');
    assert.equal(await page.evaluate(() => document.querySelector('main').closest('[inert]') !== null), true);
    const links = await panel.locator('a[hreflang]').evaluateAll(nodes => nodes.map(n => n.getAttribute('hreflang')));
    assert.deepEqual(links, ['tr-TR', 'en', 'az-AZ']);
    // Shift+Tab from close reaches brand, then wraps to last project link.
    assert.equal(await page.evaluate(() => document.activeElement.classList.contains('qctm-close')), true);
    assert.ok(await page.evaluate(() => {
      const header = getComputedStyle(document.querySelector('.site-header'));
      const banner = getComputedStyle(document.querySelector('[data-cookie-consent]'));
      return Number(header.zIndex) > Number(banner.zIndex);
    }), 'The menu must paint above the cookie banner');
    if (path === '/') await screenshot(page, 'qct-p2-mobile-menu');
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.evaluate(() => document.activeElement.classList.contains('qctm-project')), true);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.classList.contains('qctm-brand')), true);
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press('Tab');
      assert.equal(await panel.evaluate(el => el.contains(document.activeElement)), true);
    }
    await page.keyboard.press('Escape');
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
    assert.equal(await toggle.evaluate(el => document.activeElement === el), true);
    assert.equal(await page.evaluate(() => document.querySelector('main').closest('[inert]') !== null), false);
    assert.equal(await page.locator('footer').evaluate(el => el.inert), true);
    await toggle.click();
    await page.locator('[data-qctm-close]').click();
    assert.equal(await toggle.evaluate(el => document.activeElement === el), true);
    await toggle.click();
    await page.setViewportSize({ width: 1280, height: 900 });
    assert.equal(await page.evaluate(() => document.body.classList.contains('qctm-lock')), false);
    assert.equal(await page.evaluate(() => document.querySelector('main').closest('[inert]') !== null), false);
  });
}

for (const path of ['/', '/en/', '/az/']) {
  test(`marquee stops on hover, focus and offscreen without a control: ${path}`, async t => {
    const page = await pageFor(t,path,{viewport:{width:1440,height:900},reducedMotion:'no-preference'});
    const marquee=page.locator('[data-marquee]');
    const track=marquee.locator('.qct-marquee-track');
    assert.equal(await page.locator('[data-marquee-toggle]').count(),0);
    await marquee.scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>document.querySelector('[data-marquee]').hasAttribute('data-marquee-active'));
    await page.mouse.move(5,5);
    assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'running');
    await marquee.hover();
    assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
    await page.mouse.move(5,5);
    assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'running');
    await marquee.locator('.qct-marquee-item').first().focus();
    assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
    await page.evaluate(()=>document.activeElement.blur());
    await page.locator('h1').scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>!document.querySelector('[data-marquee]').hasAttribute('data-marquee-active'));
    assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await track.evaluate(el=>getComputedStyle(el).animationName),'none');
  });
  test(`video manual pause survives visibility changes and resume works: ${path}`, async t => {
    const page = await pageFor(t, path);
    assert.equal(await page.locator('[data-film-toggle], .qct-film-toggle').count(), 0, 'Brand video must have no overlay button in the DOM');
    const video = page.locator('[data-qct-brand-film]');
    assert.equal(await video.getAttribute('role'), null, 'Keep native video semantics instead of an invalid button role');
    assert.equal(await video.getAttribute('tabindex'), '0', 'Video must remain keyboard focusable');
    assert.equal(await video.getAttribute('aria-pressed'), null, 'Non-button video must not expose aria-pressed');
    await video.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => !document.querySelector('[data-qct-brand-film]').paused);
    await video.click();
    assert.equal(await video.evaluate(el => el.paused), true);
    await page.locator('h1').scrollIntoViewIfNeeded();
    await video.scrollIntoViewIfNeeded();
    assert.equal(await video.evaluate(el => el.paused), true);
    await video.focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => !document.querySelector('[data-qct-brand-film]').paused);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(() => document.querySelector('[data-qct-brand-film]').paused);
  });
  test(`reduced motion prevents initial video autoplay: ${path}`, async t => {
    const page = await pageFor(t, path, { reducedMotion: 'reduce' });
    await page.locator('[data-qct-brand-film]').scrollIntoViewIfNeeded();
    assert.equal(await page.locator('[data-qct-brand-film]').evaluate(el => el.paused), true);
    assert.equal(await page.locator('[data-film-toggle]').count(), 0);
    assert.equal(await page.locator('[data-qct-brand-film]').getAttribute('aria-pressed'), null);
  });
}

test('desktop layout stays within viewport with usable motion controls', async t => {
  const page = await pageFor(t, '/', { viewport: { width: 1440, height: 1000 } });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await screenshot(page, 'qct-p2-desktop');
  assert.equal(await page.locator('[data-film-toggle]').count(), 0, 'No video overlay control should exist');
  await page.locator('[data-qct-brand-film]').scrollIntoViewIfNeeded();
  await screenshot(page, 'qct-p2-motion-controls');
});

test('marketplace quote keeps selected channel and never invents a fixed price', async t => {
  const page = await pageFor(t);
  await page.locator('[data-service]').selectOption('marketplace');
  await page.locator('[data-platform]').selectOption('amazon-us');
  await page.locator('[data-products]').selectOption('25');
  assert.equal(await page.locator('[data-total]').textContent(), 'Özel teklif');
  const quote = await message(page);
  assert.ok(quote.includes('Amazon Amerika'));
  assert.ok(quote.includes('11–25 ürün'));
  assert.ok(quote.includes('özel teklif talep ediyorum'));
  assert.ok(!quote.includes('TL’den'));
  assert.equal(await page.locator('[data-whatsapp]').getAttribute('aria-disabled'), 'false');
});

for (const path of ['/pazaryeri-kurulumu/', '/amazon-turkiye-magaza-kurulumu/', '/amazon-amerika-magaza-kurulumu/']) {
  test(`marketplace logo strip and navigation stay visible: ${path}`, async t => {
    const page = await pageFor(t, path, { viewport: { width: 390, height: 844 } });
    assert.equal(await page.locator('.marketplace-channel-viewport').count(), 1);
    assert.equal(await page.locator('.marketplace-channel-set').count(), 2);
    assert.equal(await page.locator('.marketplace-channel-set').first().locator('.marketplace-channel').count(), 5);
    assert.equal(await page.locator('.marketplace-channel-track').evaluate(el => getComputedStyle(el).animationName), 'marketplace-marquee');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.locator('[data-qctm-toggle]').click();
    await page.locator('[data-qctm-group-toggle]').and(page.getByRole('button', { name: /Hizmetler/ })).click();
    assert.equal(await page.locator('[data-qctm-group-panel] a[href="/pazaryeri-kurulumu/"]').count(), 1);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await page.locator('.marketplace-channel-track').evaluate(el => getComputedStyle(el).animationName), 'none');
  });
}

test('three localized commerce models work with keyboard and without JavaScript, with reduced motion', async t => {
  for (const path of ['/', '/en/', '/az/']) {
    const page = await pageFor(t, path, { javaScriptEnabled: false, reducedMotion: 'reduce' });
    const model = page.locator('#qct-system-model');
    await model.scrollIntoViewIfNeeded();
    const radios = model.locator('input[type=radio]');
    const panels = model.locator('[data-system-panel]');
    assert.equal(await radios.count(), 3);
    assert.equal(await radios.nth(0).isChecked(), true);
    assert.equal(await panels.nth(0).isVisible(), true);
    await radios.nth(0).focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await radios.nth(1).isChecked(), true);
    assert.equal(await panels.nth(1).isVisible(), true);
    assert.equal(await panels.nth(0).isVisible(), false);
    await page.keyboard.press('ArrowRight');
    assert.equal(await radios.nth(2).isChecked(), true);
    assert.equal(await panels.nth(2).isVisible(), true);
    assert.equal(await panels.nth(2).evaluate(el => getComputedStyle(el).animationName), 'none');
    assert.equal(await panels.nth(2).locator('a').count(), 1);
    await model.locator('label').nth(0).click();
    assert.equal(await panels.nth(0).isVisible(), true);
    const comparison = page.locator('[data-project-showcase]');
    const viewport = comparison.locator('[data-project-viewport]');
    assert.equal(await comparison.locator('[data-portfolio-project]').count(), 22);
    await viewport.focus();
    assert.equal(await viewport.evaluate(el => document.activeElement === el), true);
    assert.equal(await viewport.locator('ul:not([aria-hidden])').evaluate(el => getComputedStyle(el).display), 'grid');
    assert.equal(await viewport.evaluate(el => el.scrollWidth <= el.clientWidth), true);
    assert.equal(await comparison.locator('[data-project-track]').evaluate(el => getComputedStyle(el).animationName), 'none');
    await assertNoHorizontalOverflow(page, path);
    await page.close();
  }
});

test('commerce motion experience is responsive on desktop and mobile', async t => {
  for (const path of ['/', '/en/', '/az/']) {
    for (const viewport of [{width: 360, height: 800}, {width: 1440, height: 900}]) {
      const page = await pageFor(t, path, { viewport });
      const model = page.locator('#qct-system-model');
      const panels = model.locator('[data-system-panel]');
      await model.locator('label').nth(1).click();
      assert.equal(await panels.nth(1).isVisible(), true);
      const panel = await panels.nth(1).boundingBox();
      const diagram = await panels.nth(1).locator('.qct-system-diagram').boundingBox();
      assert.ok(panel && diagram && diagram.x >= panel.x && diagram.x + diagram.width <= panel.x + panel.width + 1);
      await assertNoHorizontalOverflow(page, path);
      const heading = page.locator('.qct-hero h1');
      assert.equal(await heading.evaluate(el => getComputedStyle(el).opacity), '1');
      await page.close();
    }
  }
});

test('compact quote builder fits desktop fold and is reachable within one mobile viewport scroll in all locales', async t => {
  for (const path of ['/', '/en/', '/az/']) {
    for (const viewport of [{width:1920,height:900},{width:1280,height:720},{width:390,height:844},{width:360,height:800}]) {
      const page = await pageFor(t, path, { viewport, reducedMotion:'reduce' });
      await page.evaluate(async () => { await document.fonts.ready; window.scrollTo(0,0); });
      const calc = page.locator('.qct-calculator');
      const box = await calc.boundingBox();
      const result = await calc.locator('.qct-result-btn').boundingBox();
      const header = await page.locator('#masthead').boundingBox();
      assert.ok(box && result && header, path + ': layout exists');
      assert.ok(header.height <= 75, path + ': compact header');
      if (viewport.width >= 1000) {
        assert.ok(box.y + box.height <= viewport.height + 2, path + ': ' + viewport.width + '×' + viewport.height + ' full calculator within initial viewport; bottom=' + (box.y + box.height));
      } else {
        assert.ok(box.y < viewport.height, path + ': calculator starts in first viewport');
        assert.ok(box.y + box.height <= 2 * viewport.height, path + ': ' + viewport.width + '×' + viewport.height + ' result reachable within one viewport of scroll; bottom=' + (box.y + box.height));
      }
      for (const select of await calc.locator('select').all()) assert.ok((await select.boundingBox()).height >= 44, path + ': select touch target');
      assert.ok(result.height >= 44, path + ': quote touch target');
      assert.ok(await calc.locator('.qct-external-cost-note').isVisible(), path + ': price exclusions preserved');
      assert.match(await page.locator('#masthead .site-title img').getAttribute('src'), /horizontal-light-cherry-v1\.webp$/);
      const style = (selector, property) => page.locator(selector).first().evaluate((element, name) => getComputedStyle(element)[name], property);
      assert.equal(await page.locator('#masthead .site-header__inner').evaluate(e => getComputedStyle(e,'::before').backgroundColor), 'rgba(247, 243, 236, 0.87)', path + ': cream glass header');
      assert.equal(await style('.qct-hero', 'backgroundColor'), 'rgb(247, 243, 236)', path + ': cream hero');
      assert.equal(await style('.qct-hero h1', 'webkitTextFillColor'), 'rgb(33, 31, 28)', path + ': charcoal headline');
      assert.equal(await style('.qct-hero h1 em', 'webkitTextFillColor'), 'rgb(33, 31, 28)', path + ': charcoal emphasis');
      assert.equal(await style('.qct-hero-actions .qct-btn-primary', 'backgroundColor'), 'rgb(180, 35, 60)', path + ': cherry primary action');
      assert.equal(await style('.qct-hero-actions .qct-text-link', 'borderTopColor'), 'rgb(128, 116, 103)', path + ': neutral outline');
      assert.equal(await style('.qct-calculator', 'backgroundColor'), 'rgb(247, 243, 236)', path + ': cream calculator');
      await assertNoHorizontalOverflow(page,path);
      await page.close();
    }
  }
});

test('portfolio ribbon loops, pauses on hover and out of view, and respects reduced motion', async t => {
  for (const path of ['/', '/en/', '/az/']) {
    const page = await pageFor(t, path, {viewport:{width:1440,height:900},reducedMotion:'no-preference'});
    const showcase = page.locator('[data-project-showcase]');
    const viewport = showcase.locator('[data-project-viewport]');
    const track = showcase.locator('[data-project-track]');
    assert.equal(await showcase.getAttribute('data-showcase-running'), null);

    const flow = page.locator('#qct-system-model');
    await flow.locator('.qct-system-stage').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('#qct-system-model').hasAttribute('data-qct-flow-active'));
    assert.equal(await flow.locator('.qct-system-panel--0 .qct-system-real-scene img').count(), 1);
    assert.equal(await flow.locator('.qct-system-panel--0').evaluate(el => getComputedStyle(el).animationName), 'qctSceneFade');

    await viewport.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('[data-project-showcase]').hasAttribute('data-showcase-running'));
    assert.equal(await track.evaluate(el => getComputedStyle(el).animationIterationCount), 'infinite');
    const initial = await track.evaluate(el => getComputedStyle(el).transform);
    await page.waitForFunction(before => getComputedStyle(document.querySelector('[data-project-track]')).transform !== before, initial);
    assert.equal(await showcase.locator('button').count(), 0);
    await viewport.hover();
    assert.equal(await track.evaluate(el => getComputedStyle(el).animationPlayState), 'paused');
    const paused = await track.evaluate(el => getComputedStyle(el).transform);
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    assert.equal(await track.evaluate(el => getComputedStyle(el).transform), paused);
    await page.mouse.move(0,0);
    assert.equal(await track.evaluate(el => getComputedStyle(el).animationPlayState), 'running');
    await flow.locator('.qct-system-stage').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => !document.querySelector('[data-project-showcase]').hasAttribute('data-showcase-running'));
    assert.equal(await track.evaluate(el => getComputedStyle(el).animationPlayState), 'paused');
    await viewport.scrollIntoViewIfNeeded();
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await track.evaluate(el => getComputedStyle(el).animationName), 'none');
    await assertNoHorizontalOverflow(page, path);
    await page.close();
  }
  const mobile = await pageFor(t, '/', {viewport:{width:360,height:800},hasTouch:true,isMobile:true});
  const band = mobile.locator('[data-project-showcase]');
  await band.locator('[data-project-viewport]').scrollIntoViewIfNeeded();
  await mobile.waitForFunction(() => document.querySelector('[data-project-showcase]').hasAttribute('data-showcase-running'));
  assert.equal(await band.locator('[data-project-track]').evaluate(el => getComputedStyle(el).animationIterationCount), 'infinite');
  await assertNoHorizontalOverflow(mobile,'mobile portfolio');
});

test('all work indexes use two columns at desktop widths and one on phones', async t => {
  for (const path of ['/calismalar/', '/en/work/', '/az/isler/']) {
    const page = await pageFor(t, path, { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const grid = page.locator('[data-work-grid]');
    const cards = grid.locator('article');
    assert.equal(await cards.count(), 13, path);
    const layout = () => cards.evaluateAll(elements => elements.slice(0,3).map(el => ({
      x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth,
    })));
    let [one,two,three] = await layout();
    assert.equal(one.y,two.y,path + ': first row');
    assert.ok(one.x < two.x && three.y > one.y,path + ': desktop grid');
    assert.ok(Math.abs(one.width - two.width) <= 1,path + ': equal card widths');
    await page.setViewportSize({ width: 390, height: 844 });
    [one,two,three] = await layout();
    assert.equal(one.x,two.x,path + ': mobile columns');
    assert.ok(one.y < two.y && two.y < three.y,path + ': mobile rows');
    await assertNoHorizontalOverflow(page,path);
    const yzb = grid.locator('#portfolio-yzb-global-foods');
    assert.equal(await yzb.count(), 1, path);
    assert.equal(await yzb.locator('a.qct-portfolio-card__preview').getAttribute('href'), 'https://yzbglobalfoods.com/');
    await yzb.locator('img').scrollIntoViewIfNeeded();
    await yzb.locator('img').evaluate(img => img.decode());
    const first = cards.first().locator('img');
    await first.scrollIntoViewIfNeeded();
    await first.evaluate(img => img.decode());
    await page.close();
  }
});

test('new case studies are reachable from their work cards and preserve the existing responsive case layout', async t => {
  for (const [index, codes] of [['/calismalar/', 'tr'], ['/en/work/', 'en'], ['/az/isler/', 'az']]) {
    for (const id of ['ctseg', 'bubivela']) {
      const expected = index + id + '/';
      const page = await pageFor(t, index, { viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
      const card = page.locator(`[data-portfolio-entry="${id}"]`);
      assert.equal(await card.locator('a.qct-portfolio-card__preview').getAttribute('href'), expected);
      await card.locator('a.qct-portfolio-card__preview').click();
      assert.equal(new URL(page.url()).pathname, expected);
      const article = page.locator('.qct-work-case');
      await article.waitFor({ state: 'visible' });
      assert.equal(await article.count(), 1);
      assert.equal(await page.locator('html').getAttribute('lang'), codes);
      const heading = article.locator('h1');
      if (codes === 'tr') {
        assert.equal(await heading.textContent(), id === 'ctseg' ? 'CTSEG için çok dilli B2B tedarik sitesi' : 'Bubivela için WooCommerce mağaza tasarımı');
      }
      for (const width of [320, 390, 901, 1024, 1440]) {
        await page.setViewportSize({ width, height: 844 });
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        const layout = await heading.evaluate(async h => {
          await document.fonts.ready;
          const range = document.createRange();
          range.selectNodeContents(h);
          const rects = Array.from(range.getClientRects());
          const bounds = h.getBoundingClientRect();
          return {
            lines: new Set(rects.map(rect => Math.round(rect.top))).size,
            hWidth: bounds.width, textWidth: range.getBoundingClientRect().width, font: getComputedStyle(h).fontSize,
            fits: rects.every(rect => rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1),
          };
        });
        assert.equal(layout.fits, true, expected + ' heading fits at ' + width + 'px ' + JSON.stringify(layout));
        if (width >= 901) assert.equal(layout.lines, 1, expected + ' desktop heading at ' + width + 'px');
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      assert.equal(await article.locator('.qct-work-steps article').count(), 3);
      assert.equal(await article.locator('.qct-work-steps article > span').count(), 0);
      for (const width of [320, 390, 921, 1440]) {
        await page.setViewportSize({ width, height: 844 });
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        for (const selector of width >= 921 ? ['#qct-work-done-title', '#qct-work-related-title'] : ['#qct-work-done-title']) {
          const boxes = await page.locator(selector).evaluate(el => {
            const range = document.createRange();
            range.selectNodeContents(el);
            const rects = Array.from(range.getClientRects());
            const bounds = el.getBoundingClientRect();
            return { lines: new Set(rects.map(r => Math.round(r.top))).size, fits: rects.every(r => r.left >= bounds.left - 1 && r.right <= bounds.right + 1) };
          });
          assert.deepEqual(boxes, { lines: 1, fits: true }, expected + ' ' + selector + ' at ' + width + 'px');
        }
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));

      assert.equal(await article.locator('.qct-work-case__actions a').first().getAttribute('href'), id === 'ctseg' ? 'https://ctseg.com.tr/' : 'https://bubivela.com/');
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://qctcommerce.com' + expected);
      await assertNoHorizontalOverflow(page, expected);
      await page.setViewportSize({ width: 1440, height: 900 });
      const gap = await article.evaluate(el => {
        const work = el.querySelector('.qct-work-case__work');
        const outputs = el.querySelector('.qct-work-case__outputs');
        return {
          marginBetweenSections: Math.round(outputs.getBoundingClientRect().top - work.getBoundingClientRect().bottom),
          workBelow: parseFloat(getComputedStyle(work).paddingBottom),
          outputsAbove: parseFloat(getComputedStyle(outputs).paddingTop),
        };
      });
      assert.equal(gap.marginBetweenSections, 0, expected + ' continuous sections');
      assert.ok(gap.workBelow <= 48 && gap.outputsAbove <= 48, expected + ' compact section transition');
      await assertNoHorizontalOverflow(page, expected + ' desktop');
      await page.close();
    }
  }
});

test('cream and cherry remain legible on representative shared routes at desktop and mobile widths', async t => {
  const routes = [
    ['/e-ticaret/', '.qct-svc-hero'],
    ['/en/ecommerce/', '.page-hero'],
    ['/az/e-ticaret/', '.az-page-hero'],
    ['/fiyatlar/', '.qct-pricing-hero'],
    ['/calismalar/', '.qct-work-index'],
    ['/iletisim/', '.qct-svc-hero'],
  ];
  for (const [path, hero] of routes) {
    for (const viewport of [{width:1440,height:900}, {width:390,height:844}]) {
      const page = await pageFor(t, path, { viewport, reducedMotion:'reduce' });
      const style = (selector, property) => page.locator(selector).first().evaluate((element, name) => getComputedStyle(element)[name], property);
      assert.equal(await page.locator('#masthead .site-header__inner').evaluate(e => getComputedStyle(e,'::before').backgroundColor), 'rgba(247, 243, 236, 0.87)', path + ': shared cream glass header');
      assert.equal(await style(hero, 'backgroundColor'), 'rgb(247, 243, 236)', path + ': cream hero');
      assert.equal(await style(hero + ' h1', 'webkitTextFillColor'), 'rgb(33, 31, 28)', path + ': readable heading');
      if (viewport.width >= 1000) assert.equal(await style('#masthead .qct-header-cta', 'backgroundColor'), 'rgb(180, 35, 60)', path + ': shared cherry action');
      else assert.equal(await page.locator('#masthead .qctm-toggle').isVisible(), true, path + ': mobile menu remains reachable');
      await assertNoHorizontalOverflow(page, path);
      await page.close();
    }
  }
});

test('QCT EDGE and pathways use cherry accents while preserving dark and cream surfaces', async t => {
  for (const path of ['/', '/en/', '/az/']) {
    const page = await pageFor(t, path, { reducedMotion: 'reduce' });
    const colors = await page.evaluate(() => {
      const c = (selector, prop, pseudo) => getComputedStyle(document.querySelector(selector), pseudo)[prop];
      return {
        dark: c('.qct-edge', 'backgroundColor'),
        title: c('.qct-edge h2 em', 'color'),
        pill: c('.qct-edge-topline .qct-section-label', 'color'),
        strip: c('.qct-edge-benefits article', 'backgroundImage'),
        panel: c('.qct-edge-benefits', 'backgroundColor'),
        icons: Array.from(document.querySelectorAll('.qct-edge-benefits article'), el=>getComputedStyle(el,'::before').backgroundImage),
        rail: c('.qct-edge-benefits article', 'backgroundImage', '::before'),
        frame: c('.qct-edge-launch__list li > span', 'borderTopColor'),
        pathways: c('.qct-pathways', 'backgroundColor'),
        pathRail: c('.qct-pathway-grid article', 'backgroundImage', '::before'),
        pathPill: c('.qct-pathway-label', 'color'),
      };
    });
    assert.equal(colors.dark, 'rgb(16, 19, 25)', path);
    assert.equal(colors.pathways, 'rgb(247, 243, 236)', path);
    assert.equal(colors.title, 'rgb(255, 170, 180)', path);
    assert.equal(colors.pill, 'rgb(255, 170, 180)', path);
    assert.equal(colors.strip, 'none', path + ': neutral feature rows');
    assert.equal(colors.panel, 'rgb(29, 27, 30)', path + ': single charcoal panel');
    assert.match(colors.rail, /drop-edge\.webp/, path);
    assert.equal(new Set(colors.icons).size, 3, path + ': three distinct 3D icons');
    assert.equal(colors.frame, 'rgba(238, 120, 144, 0.26)', path);
    assert.match(colors.pathRail, /rgb\(180, 35, 60\)/, path);
    assert.equal(colors.pathPill, 'rgb(180, 35, 60)', path);
    await page.close();
  }
});

test('dark EDGE service titles and pricing callouts are legible in all three locales', async t => {
  const routes = [
    ['/yeni-nesil-web-altyapisi/', '/fiyatlar/'],
    ['/en/next-generation-web-foundation/', '/en/pricing/'],
    ['/az/yeni-nesil-veb-infrastrukturu/', '/az/qiymetler/']
  ];
  for (const [service, pricing] of routes) {
    const desktop = await pageFor(t, service, { viewport: { width: 1440, height: 900 } });
    assert.equal(await desktop.locator('.premium-hero .eyebrow').first().evaluate(el => getComputedStyle(el).color), 'rgb(180, 35, 60)', service);
    assert.equal(await desktop.locator('.premium-hero__panel-title').evaluate(el => getComputedStyle(el).color), 'rgb(249, 246, 242)', service);
    assert.equal(await desktop.locator('.premium-hero__panel-header strong span').evaluate(el => getComputedStyle(el).color), 'rgb(255, 170, 180)', service);
    assert.equal(await desktop.locator('.premium-hero__panel').evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(16, 19, 25)', service);
    await desktop.close();
    const phone = await pageFor(t, pricing);
    assert.equal(await phone.locator('.qct-pricing-hero .qct-eyebrow').first().evaluate(el => getComputedStyle(el).color), 'rgb(180, 35, 60)', pricing);
    assert.deepEqual(await phone.locator('.qct-pricing-hero .qct-pricing-disclaimer > strong').evaluateAll(elements => elements.map(el => getComputedStyle(el).color)), ['rgb(249, 246, 242)', 'rgb(249, 246, 242)'], pricing);
    await phone.close();
  }
});

test('sitewide v4 aligns the footer, EDGE plans, workflow and additional page families', async t => {
  const cherry = 'rgb(180, 35, 60)';
  const lightBerry = 'rgb(255, 170, 180)';
  const label = (selector, color = cherry, prop = 'color', pseudo = null) => [selector, prop, pseudo, color];
  const routes = [
    ...['/yeni-nesil-web-altyapisi/', '/en/next-generation-web-foundation/', '/az/yeni-nesil-veb-infrastrukturu/'].map(route => [route, [
      label('.premium-launch > .container > .eyebrow'),
      label('.premium-launch__plan:not(.is-featured) li', cherry, 'color', '::before'),
      label('.premium-launch__plan.is-featured li', lightBerry, 'color', '::before'),
      label('.premium-process__grid article', 'rgb(238, 120, 144)', 'backgroundColor', '::before'),
      label('.premium-launch', 'rgb(247, 243, 236)', 'backgroundColor'),
    ]]),
    ['/en/location/adana/', [label('.qct-location-parent a')]],
    ['/en/work/', [label('.qct-portfolio-card__actions .qct-work-link')]],
    ['/az/bloq/b2b-topdansatis-e-ticaret-portali-qurulmasi-2026/', [label('.az-blog-article .more a')]],
    ['/az/isler/bubivela/', [label('.qct-work-case__actions .qct-button--primary', cherry, 'backgroundColor')]],
    ['/tr/araclar/web-sitesi-fiyat-hesaplama/', [label('.calc__cta', cherry, 'backgroundColor'), label('.calc__hero-tag')]],
  ];
  for (const [path, targets] of routes) for (const width of [390, 1440]) {
    const page = await pageFor(t, path, { viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    for (const [selector, prop, pseudo, expected] of [
      label('footer .qcte-desk__button', cherry, 'backgroundColor'),
      label('footer .qcte-desk__badge', lightBerry),
      label('footer .qcte-col__label', lightBerry),
      ...targets,
    ]) {
      const el = page.locator(selector).first();
      assert.equal(await el.evaluate((node, [property, pe]) => getComputedStyle(node, pe)[property], [prop, pseudo]), expected, path + ' ' + selector + ' at ' + width);
    }
    await page.close();
  }
});

test('approved two-surface palette matches the homepage in all three locales', async t => {
  const light = 'rgb(247, 243, 236)';
  const dark = 'rgb(16, 19, 25)';
  for (const [home, edge] of [
    ['/', '/yeni-nesil-web-altyapisi/'],
    ['/en/', '/en/next-generation-web-foundation/'],
    ['/az/', '/az/yeni-nesil-veb-infrastrukturu/'],
  ]) for (const width of [390, 1440]) {
    const page = await pageFor(t, home, { viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const surface = s => page.locator(s).first().evaluate(e => [getComputedStyle(e).backgroundColor, getComputedStyle(e).backgroundImage]);
    for (const selector of ['.qct-system', '.qct-edge', 'footer']) assert.deepEqual(await surface(selector), [dark, 'none'], home + ' ' + selector);
    assert.deepEqual(await surface('.qct-hero'), [light, 'none'], home + ': hero surface');
    assert.equal(await page.locator('#masthead .site-header__inner').evaluate(e => getComputedStyle(e,'::before').backgroundColor), 'rgba(247, 243, 236, 0.87)', home + ': cream glass header');
    await page.goto(base + edge);
    for (const selector of ['.premium-process', '.premium-final', '.premium-hero__panel', '.qcte-desk', 'footer', ...(edge.startsWith('/az/') ? [] : ['.premium-launch__plan.is-featured'])]) {
      assert.deepEqual(await surface(selector), [dark, 'none'], edge + ' ' + selector);
    }
    for (const selector of ['.premium-launch', '.premium-faq-section', '.premium-launch__plan:not(.is-featured)']) assert.deepEqual(await surface(selector), [light, 'none'], edge + ' ' + selector);
    assert.match(await page.locator('#masthead .site-title--logo img').getAttribute('src'), /horizontal-light-cherry-v1[.]webp$/);
    await page.close();
  }
});

test('service and audience cards use cherry on pointer hover and keyboard focus', async t => {
  let verifiedCards = 0;
  for (const path of ['/web-tasarim/', '/e-ticaret/', '/hakkimizda/', '/hizmetler/', '/meta-reklamlari/', '/seo-geo/', '/whatsapp-satis/', '/yapay-zeka-otomasyonlari/']) {
    const page = await pageFor(t, path, { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const cards = page.locator('#primary a.qct-svc-card--link, #primary a.qct-svc-related__card');
    const exists = await cards.count();
    assert.ok(exists > 0, path + ': at least one linked card is present');
    for (const card of await cards.all()) {
      const heading = card.locator('h3');
      if (await heading.count() !== 1) continue;
      const href = await card.getAttribute('href');
      await card.hover();
      await page.waitForFunction(el => getComputedStyle(el).color === 'rgb(180, 35, 60)', await heading.elementHandle(), {timeout:1200});
      await page.mouse.move(5, 5);
      await page.keyboard.press('Tab');
      await card.focus();
      await page.waitForFunction(el => getComputedStyle(el).color === 'rgb(180, 35, 60)', await heading.elementHandle(), {timeout:1200});
      assert.equal(await card.getAttribute('href'), href, path);
      assert.equal(await card.evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(247, 243, 236)', path);
      verifiedCards++;
    }
    await page.close();
  }
  assert.equal(verifiedCards, 53, 'all current linked service and audience cards exercised');
});

test('showcase layouts balance card sets and preserve narrow viewports', async t => {
  const page = await pageFor(t, '/hizmetler/', { viewport:{width:1536,height:940}, reducedMotion:'reduce' });
  const failures = [];
  for (const [path, grid, columns] of [
    ['/en/services/', '.service-grid',5], ['/hizmetler/', '.qct-svc-grid',5], ['/az/xidmetler/', '.az-page-grid',5],
    ['/en/web-design/', '.process-grid',4], ['/en/location/azerbaijan/', '.service-grid',3],
    ['/web-tasarim/', '.qct-svc-related__grid',3], ['/seo-geo/', '.qct-svc-related__grid',5],
    ['/e-ticaret/', '.qct-svc-grid:has(>:nth-child(8))',4], ['/meta-reklamlari/', '.qct-svc-grid:has(>:nth-child(8))',4],
    ['/shopify-magaza-kurulumu/', '.qct-platform-checklist .qct-benefit-grid',3],
    ['/iletisim/', '.qct-svc-grid',3], ['/fiyatlar/'], ['/calismalar/misima/'], ['/calismalar/adakci/'],
    ['/whatsapp-satis/'], ['/pazaryeri-kurulumu/'], ['/yapay-zeka-otomasyonlari/'], ['/az/elaqe/'], ['/en/contact/']
  ]) {
    await page.setViewportSize({width:1536,height:940});
    await page.goto(base + path);
    await page.evaluate(()=>document.fonts.ready);
    if(grid) assert.equal(await page.locator(grid).first().evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),columns,path);
    if(path==='/en/web-design/') assert.equal(await page.locator('.process-grid article > span:first-child:visible').count(),0);
    for (const width of [1536,390]) {
      await page.setViewportSize({width,height:940});
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      try {
        await assertNoHorizontalOverflow(page, path+' '+width);
      } catch(error) { failures.push(error.message.slice(0,1400)); }
      if(width===1536) console.log(path,await page.locator('main h1,.qct-work-case__lead,.qct-pricing-hero .qct-lead,.qct-svc-final__title,.qct-pricing-edge-card__note,.section-heading h2,.qct-section__title').evaluateAll(els=>els.map(el=>Math.round(el.getBoundingClientRect().height/parseFloat(getComputedStyle(el).lineHeight)))));
    }
  }
  assert.deepEqual(failures, []);
});

test('home system heading and introduction share a centred column in all locales', async t => {
  for (const path of ['/', '/en/', '/az/']) {
    const page = await pageFor(t,path,{reducedMotion:'reduce'});
    for (const width of [390,1366,1920]) {
      await page.setViewportSize({width,height:920});
      const layout = await page.locator('.qct-system-heading').evaluate(async el => {
        await document.fonts.ready;
        const [title, intro] = [...el.children].map(node => {
          const box = node.getBoundingClientRect();
          const style = getComputedStyle(node);
          return {centre:box.left+box.width/2,align:style.textAlign,lines:Math.round(box.height/parseFloat(style.lineHeight)),top:box.top,bottom:box.bottom};
        });
        return {title,intro};
      });
      for (const block of Object.values(layout)) {
        assert.equal(block.align,'center',path);
        assert.ok(Math.abs(block.centre-width/2)<2,path);
        if(width>=1366) assert.equal(block.lines,1,path+' '+width);
      }
      assert.ok(layout.intro.top>layout.title.bottom,path);
    }
    await page.close();
  }
});

test('website estimate controls stay within the mobile viewport',async t=>{
  const path='/tr/araclar/web-sitesi-fiyat-hesaplama/';
  const page=await pageFor(t,path,{reducedMotion:'reduce'});
  for(const width of [320,360,390,768]){
    await page.setViewportSize({width,height:844});
    await page.evaluate(()=>document.fonts.ready);
    await assertNoHorizontalOverflow(page,path);
    assert.ok(await page.locator('.calc__form select').first().evaluate(el=>el.getBoundingClientRect().right<=innerWidth));
  }
});

test('menu illustrations load in three languages and audience cards balance',async t=>{
 const page=await pageFor(t,'/e-ticaret/',{viewport:{width:1536,height:940},reducedMotion:'reduce'});
 const cards=page.locator('.qct-svc-grid:has(>:nth-child(5):last-child)').first();
 await page.evaluate(()=>document.fonts.ready);
 assert.deepEqual(await cards.locator('h3').evaluateAll(els=>els.map(el=>Math.round(el.getBoundingClientRect().height/parseFloat(getComputedStyle(el).lineHeight)))),[1,1,1,1,1]);
 const boxes=await cards.locator(':scope > *').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().toJSON()));
 assert.equal(boxes.length,5);
 assert.equal(boxes[2].top,boxes[0].top);
 assert.ok(boxes[3].top>boxes[0].top && boxes[4].top===boxes[3].top);
 assert.ok(Math.abs(boxes[4].right-boxes[2].right)<2 && boxes[3].width>boxes[0].width);
 for(const path of ["/yeni-nesil-web-altyapisi/","/en/next-generation-web-foundation/","/az/yeni-nesil-veb-infrastrukturu/","/hizmetler/","/en/services/","/az/xidmetler/","/e-ticaret/","/en/ecommerce/","/az/e-ticaret/","/pazaryeri-kurulumu/","/en/marketplace-setup/","/az/pazaryeri-qurulmasi/","/amazon-turkiye-magaza-kurulumu/","/en/amazon-turkiye-store-setup/","/az/amazon-turkiye-magaza-qurulmasi/","/amazon-amerika-magaza-kurulumu/","/en/amazon-us-store-setup/","/az/amazon-amerika-magaza-qurulmasi/","/shopify-magaza-kurulumu/","/en/shopify-store-setup/","/az/shopify-magaza-qurulmasi/","/ikas-magaza-kurulumu/","/en/ikas-store-setup/","/az/ikas-magaza-qurulmasi/","/web-tasarim/","/en/web-design/","/az/veb-dizayn/","/whatsapp-satis/","/en/whatsapp-sales/","/az/whatsapp-satis/","/seo-geo/","/en/search-visibility/","/az/seo-geo/","/meta-reklamlari/","/en/meta-ads/","/az/meta-reklamlari/","/yapay-zeka-otomasyonlari/","/en/ai-automation/","/az/ai-avtomatlasdirma/","/ureticiler/","/en/manufacturers/","/az/istehsalcilar/","/ihracatcilar/","/en/exporters/","/az/ixracatcilar/","/distributor-b2b/","/en/distributors-b2b/","/az/distributor-b2b/","/e-ticaret-markalari/","/en/ecommerce-brands/","/az/e-ticaret-brendleri/"]){
  await page.goto(new URL(path,page.url()).href,{waitUntil:'domcontentloaded'});
  for(const width of [1536,390]){
   await page.setViewportSize({width,height:900});
   const result=await page.evaluate(async()=>{
    const hero=document.querySelector('main h1').closest('.qct-svc-hero,.az-page-hero,.page-hero,.premium-hero,.marketplace-hero,.qct-platform-hero,.qct-segment-hero');
    const src=getComputedStyle(hero).backgroundImage.match(/url\("([^"]+atlas[^"]+)"\)/)?.[1];
    if(!src)return false;
    const img=new Image();img.src=src;await img.decode();
    return document.documentElement.scrollWidth<=innerWidth+1;
   });
   assert.ok(result,path+' '+width);
  }
 }
});

test('mobile hero benefits form one equal row without clipped labels',async t=>{
  for(const route of ['/','/en/','/az/']){
    const page=await pageFor(t,route,{reducedMotion:'reduce'});
    for(const width of [320,360,390,430,760]){
      await page.setViewportSize({width,height:844});
      const cells=await page.locator('.qct-hero-copy > .qct-proof-line > span').evaluateAll(async els=>{
        await document.fonts.ready;
        return els.map(el=>{
          const {top,width}=el.getBoundingClientRect();
          return {top,width,overflow:el.scrollWidth-el.clientWidth,icon:getComputedStyle(el,'::before').backgroundImage};
        });
      });
      assert.equal(cells.length,3);
      assert.ok(cells.every(c=>c.top===cells[0].top && Math.abs(c.width-cells[0].width)<1 && c.overflow<=1 && c.icon.includes('svg')),route+' '+width+JSON.stringify(cells.map(({top,width,overflow})=>[top,width,overflow])));
    }
  }
});

test('mobile ticker loops, pauses and respects motion settings',async t=>{
 for(const path of ['/','/en/','/az/']){
  const page=await pageFor(t,path,{reducedMotion:'no-preference'});
  const track=page.locator('.ticker-track');
  for(const width of [320,390,760]){
   await page.setViewportSize({width,height:850});
   assert.ok(await track.isVisible(),path);
   assert.equal(await page.locator('.qct-proof-line').isVisible(),false);
   const state=await track.evaluate(async el=>{
    await document.fonts.ready;
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    return [el.getAnimations().length,el.scrollWidth,el.parentElement.clientWidth,document.documentElement.scrollWidth,innerWidth,getComputedStyle(el).animationName];
   });
   assert.ok(state[0]>0 && state[1]*2/3>=state[2] && state[3]<=state[4]+1,path+' '+state.join(' '));
  }
  assert.equal(await page.locator('.hero-ticker :is(input,button)').count(),0);
  await page.locator('.hero-ticker').hover();
  await page.mouse.down();
  assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
  await page.mouse.up();
  await page.setViewportSize({width:1366,height:850});
  assert.equal(await track.isVisible(),false);
  assert.ok(await page.locator('.qct-proof-line').isVisible());
 }
});

test('mobile footer groups expand and recover at desktop width', async t=>{
  for(const path of ['/','/e-ticaret/','/en/','/az/']){
    const page=await pageFor(t,path,{reducedMotion:'reduce'});
    const reject=page.locator('[data-cookie-reject]').first();
    if(await reject.isVisible())await reject.click();
    const groups=page.locator('#colophon .ti-grid details, #colophon .qcte-grid nav');
    assert.ok(await groups.count()>=3,path);
    for(const group of await groups.all()){
      const link=group.locator('a').first();
      assert.equal(await link.isVisible(),false,path);
      await group.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
      await group.locator('summary,button').first().click();
      assert.ok(await link.isVisible(),path);
      await assertNoHorizontalOverflow(page,path);
    }
    await page.waitForSelector('html[data-footer-visible]');
    assert.equal(await page.locator('.qct-whatsapp').first().isVisible(),false);
    await page.setViewportSize({width:1366,height:900});
    await page.waitForSelector('#colophon .qcte-grid button',{state:'detached'});
    for(const group of await groups.all())assert.ok(await group.locator('a').first().isVisible(),path);
  }
});

test('mobile introductions, footer branding and every price category align centrally',async t=>{
  const page=await pageFor(t,'/',{reducedMotion:'reduce'});
  for(const path of ['/','/en/','/az/','/fiyatlar/','/az/qiymetler/']){
    await page.goto(base+path);
    for(const width of [320,390,430]){
      await page.setViewportSize({width,height:850});
      const result=await page.evaluate(async()=>{
        await document.fonts.ready;
        const nodes=[...document.querySelectorAll('.qct-ecosystem-head p,.qct-edge-launch__pricing strong,.qct-edge-benefits article span,.qct-benefit-grid article h3,.qct-offers h2,.qct-search-faq h2,.end-copy h2,.qct-price-category h2,.qct-price-info p,.qct-price-tag small,.ti-grid>div,.qcte-brand')];
        return {count:nodes.length,miss:nodes.filter(el=>getComputedStyle(el).textAlign!=='center').map(el=>el.textContent.slice(0,32))};
      });
      assert.ok(result.count>3,path);
      assert.deepEqual(result.miss,[],path+' '+width);
      await assertNoHorizontalOverflow(page,path);
    }
  }
});

test('mobile portfolio facts share equal tracks with a full-width final odd entry',async t=>{
  const page=await pageFor(t,'/calismalar/',{reducedMotion:'reduce'});
  for(const path of ['/calismalar/','/en/work/','/az/isler/']){
    await page.goto(base+path);
    for(const width of [320,390,430]){
      await page.setViewportSize({width,height:850});
      const sets=await page.locator('.qct-portfolio-grid .qct-work-facts-grid').evaluateAll(async grids=>{
        await document.fonts.ready;
        return grids.map(grid=>{
          const entries=[...grid.children];
          const rows=entries.map(el=>el.getBoundingClientRect());
          return {count:entries.length,ok:entries.every((el,i)=>{
            const full=i===entries.length-1 && i%2===0;
            return Math.abs(rows[i].width-grid.clientWidth/(full?1:2))<2 &&
              (i%2===0 || rows[i].top===rows[i-1].top) &&
              el.scrollWidth<=el.clientWidth+1 && getComputedStyle(el).textAlign==='center';
          })};
        });
      });
      assert.ok(sets.length && sets.every(s=>s.ok),path+' '+width+' '+JSON.stringify(sets));
      if(path==='/calismalar/')assert.ok(sets.some(s=>s.count===3));
      await assertNoHorizontalOverflow(page,path);
    }
  }
});

test('mobile pathway bullets stay beside their first word and EDGE lists read from the left',async t=>{
  const page=await pageFor(t,'/',{reducedMotion:'reduce'});
  for(const path of ['/','/en/','/az/','/fiyatlar/','/az/qiymetler/']){
    await page.goto(base+path);
    for(const width of [320,390,430,650]){
      await page.setViewportSize({width,height:850});
      const report=await page.evaluate(async()=>{
        await document.fonts.ready;
        const items=[...document.querySelectorAll('.qct-pathway-grid li,.qct-edge-launch__list li,.qct-pricing-edge-card__perks li')];
        const bad=items.filter(el=>{
          if(!['start','left'].includes(getComputedStyle(el).textAlign))return true;
          if(!el.closest('.qct-pathway-grid'))return false;
          const r=document.createRange();
          r.selectNodeContents(el);
          const gap=r.getClientRects()[0].left-el.getBoundingClientRect().left;
          return gap<9 || gap>25;
        });
        return {count:items.length,bad:bad.map(el=>el.innerText.slice(0,30))};
      });
      assert.ok(report.count>0,path);
      assert.deepEqual(report.bad,[],path+' '+width);
      await assertNoHorizontalOverflow(page,path);
    }
  }
});

test('phone offer details separate scope from alternative prices',async t=>{
 const page=await pageFor(t,'/',{reducedMotion:'reduce'});
 for(const path of ['/','/en/','/az/']){
  await page.goto(base+path);
  for(const width of [320,390,430]){
   await page.setViewportSize({width,height:844});
   const lines=await page.locator('.offer-extra').evaluateAll(async nodes=>{
    await document.fonts.ready;
    return nodes.map(el=>el.getBoundingClientRect().top>el.parentElement.getBoundingClientRect().top+10 && el.scrollWidth<=el.clientWidth+1);
   });
   assert.ok(lines.length>=3 && lines.every(Boolean),path+' '+width);
   await assertNoHorizontalOverflow(page,path);
  }
 }
});

test('header motion follows scrolling and respects reduced motion',async t=>{
  for(const path of ['/','/en/','/az/']){
    const page=await pageFor(t,path,{reducedMotion:'no-preference'});
    for(const width of [390,1440]){
      await page.setViewportSize({width,height:850});
      const rail=page.locator('#masthead .qct-reading-rail');
      await page.evaluate(async()=>{
        await document.fonts.ready;
        const root=document.scrollingElement;
        root.scrollTo({top:(root.scrollHeight-root.clientHeight)/2,behavior:'instant'});
      });
      await page.waitForFunction(()=>{
        const line=document.querySelector('.qct-reading-rail');
        const scale=new DOMMatrix(getComputedStyle(line,'::before').transform).a;
        return scale>.35 && scale<.8;
      },null,{timeout:3000}).catch(async()=>assert.fail(JSON.stringify(await rail.evaluate(el=>[location.pathname,innerWidth,scrollY,document.documentElement.scrollHeight,el.style.cssText,getComputedStyle(el,'::before').transform,getComputedStyle(el).display]))));
      assert.ok(await rail.isVisible());
      await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForFunction(()=>matchMedia('(prefers-reduced-motion:reduce)').matches && new DOMMatrix(getComputedStyle(document.querySelector('.qct-reading-rail'),'::before').transform).a===0,null,{timeout:3000});
  }
});

test('one-time project add-on fees agree across Turkish and English quote calculators', async t => {
  const expected=[3900,5900,3900,1490,4900,2990];
  for (const path of ['/','/en/']) {
    const page=await pageFor(t,path);
    await page.locator('[data-service]').selectOption('corporate');
    const boxes=page.locator('[data-addon]');
    assert.deepEqual(await boxes.evaluateAll(els=>els.map(el=>Number(el.value))),expected,path);
    for(let i=0;i<expected.length;i++){
      await boxes.nth(i).check();
      const total=new Intl.NumberFormat('tr-TR').format(14900+expected[i]);
      assert.match(await page.locator('[data-total]').textContent(),new RegExp(total.replaceAll('.','\\.')+' TL'),path);
      assert.ok((await message(page)).includes(total+' TL'),path);
      await boxes.nth(i).uncheck();
    }
    await page.close();
  }
});

test('standalone website estimate uses the same scope-based price catalog and never stacks visibility modules', async t=>{
  const page=await pageFor(t,'/tr/araclar/web-sitesi-fiyat-hesaplama/');
  await page.locator('[name="pages"]').fill('5');
  await page.locator('[name="products"]').fill('0');
  const opts=page.locator('.calc__checks input');
  assert.equal(await opts.nth(0).getAttribute('data-cost'),'4900');
  await opts.nth(7).check();
  assert.equal(await opts.nth(7).getAttribute('data-cost'),'3900');
  const money=n=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0}).format(n);
  const expectRange=n=>money(Math.max(14900,Math.round(n*.95)))+' – '+money(Math.round(n*1.1));
  assert.equal(await page.locator('[data-out="range"]').textContent(),expectRange(18800));
  await opts.nth(8).check();
  assert.equal(await opts.nth(8).getAttribute('data-cost'),'5900');
  assert.equal(await opts.nth(7).isChecked(),false);
  assert.equal(await page.locator('[data-out="range"]').textContent(),expectRange(20800));
});
