import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = 'https://qctcommerce.com';
const routes = [
  ['/seo-geo/', '/audit/', '/fiyatlar/', '/calismalar/ctseg/', 'Site adresi', 'Hedef pazar', 'visibility'],
  ['/en/search-visibility/', '/en/audit/', '/en/pricing/', '/en/work/ctseg/', 'Website', 'Target market', 'visibility'],
  ['/az/seo-geo/', '/az/reqemsal-audit/', '/az/qiymetler/', '/az/isler/ctseg/', 'Sayt ünvanı', 'Hədəf bazar', 'visibility'],
  ['/e-ticaret/', '/#fiyat-hesapla', '/fiyatlar/', '/calismalar/bubivela/', 'Yaklaşık ürün sayısı', 'Hedef pazar', 'commerce'],
  ['/en/ecommerce/', '/en/#fiyat-hesapla', '/en/pricing/', '/en/work/bubivela/', 'Approximate product count', 'Target market', 'commerce'],
  ['/az/e-ticaret/', '/az/#qiymet-hesabla', '/az/qiymetler/', '/az/isler/bubivela/', 'Təxmini məhsul sayı', 'Hədəf bazar', 'commerce'],
];
const readPage = path => readFileSync('dist' + path + 'index.html', 'utf8');
for (const [path, next, pricing, proof, field, market, kind] of routes) {
  test(path + ' keeps the localized service CTA, scope and real case in the main content', () => {
    const html = readPage(path);
    const main = html.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)?.[1];
    assert.ok(main, 'main content');
    const entries = [...main.matchAll(/<section\b[^>]*data-service-entry="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
    assert.equal(entries.length, 1);
    assert.equal(entries[0][1], kind);
    const block = entries[0][2];
    const cta = block.match(/href="(https:\/\/wa\.me\/905326226336\?[^"]+)"/)?.[1];
    assert.ok(cta);
    const draft = new URL(cta).searchParams.get('text');
    assert.ok(draft.includes(field + ':'), 'brief has a localized first field');
    assert.ok(draft.includes(market + ':'), 'brief asks for target market');
    for (const target of [next, pricing, proof]) assert.ok(block.includes('href="' + target + '"'), target);
    assert.ok(html.includes('href="' + root + path + '"'));
    if (kind === 'visibility') assert.ok(main.includes('id="dynamic-seo-' + (path.startsWith('/az/') ? 'az-title' : path.startsWith('/en/') ? 'en-title' : 'plans-title') + '"'), 'monthly plans remain inside main');
  });
}

test('sitemap has accurate release dates only on the changed commercial and recent case pages', () => {
  const xml = readFileSync('dist/sitemap-0.xml', 'utf8');
  const records = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, b]) => [b.match(/<loc>([^<]+)/)?.[1], b]);
  const sitemap = new Map(records);
  for (const path of new Set(routes.flatMap(([path,, , proof]) => [path, proof]))) assert.match(sitemap.get(root + path) || '', /<lastmod>2026-12-17(?:T|<)/, path);
  assert.doesNotMatch(sitemap.get(root + '/blog/') || '', /<lastmod>/, 'no blanket timestamps');
});

test('both discovery references use the verified EDGE locale terms and canonical routes', () => {
  for (const filename of ['llms.txt', 'llms-full.txt']) {
    const content = readFileSync('dist/' + filename, 'utf8');
    for (const p of ['/yeni-nesil-web-altyapisi/', '/en/next-generation-web-foundation/', '/az/yeni-nesil-veb-infrastrukturu/']) assert.ok(content.includes(root + p), filename + ': ' + p);
    assert.match(content, /separately in writing in AZN, without the Türkiye launch bonus/i);
  }
});
