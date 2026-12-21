import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const domain = 'https://qctcommerce.com';
const routes = [
  ['/lokasyon/ankara/seo-geo/', /SEO’ya tarama ve indeks kontrolüyle başlıyoruz/, '/audit/'],
  ['/en/location/ankara/search-visibility/', /start with crawlability and indexing/, '/en/audit/'],
  ['/lokasyon/ankara/web-tasarim/', /mobil uyumlu kurumsal siteler tasarlıyoruz/, '/tr/araclar/web-sitesi-fiyat-hesaplama/'],
  ['/en/location/ankara/web-design/', /build mobile-friendly corporate websites/, '/en/pricing/'],
  ['/seo-geo/', /SEO hizmetimiz tarama ve indeks kontrolüyle başlar/, '/web-tasarim/'],
  ['/en/search-visibility/', /Our SEO service starts with crawlability and indexing/, '/en/web-design/'],
  ['/az/seo-geo/', /SEO xidmətimiz tarama və indekslənmənin yoxlanması ilə başlayır/, '/az/veb-dizayn/'],
];

const read = (route) => readFileSync(`dist${route}index.html`, 'utf8');
for (const [path, answer, destination] of routes) {
  test(`${path} answers the purchase question below its H1 and links to a relevant next step`, () => {
    const html = read(path);
    const main = html.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)?.[1] ?? '';
    const lead = main.match(/<\/h1>\s*<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '';
    const visible = lead.replace(/<[^>]*>/g, '').replace(/&#39;|&apos;/g, "'");
    assert.match(visible, answer, 'direct answer in the first paragraph after the H1');
    const area = path.includes('/ankara/') ? main : (main.match(/<section\b[^>]*data-service-entry="visibility"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '');
    const nextLink = area.match(new RegExp(`<a\\b[^>]*href="${destination}"[^>]*>([^<]+)</a>`, 'g'))?.[0];
    assert.ok(nextLink, 'descriptive in-content link to ' + destination);
    assert.ok(existsSync(`dist${destination}index.html`), 'destination is a built local page');
    assert.ok(html.includes('<link rel="canonical" href="' + domain + path + '">'), 'self canonical remains present');
  });
}

test('Ankara-specific leads do not appear on other city or service pages', () => {
  for (const path of ['/lokasyon/bursa/seo-geo/', '/lokasyon/ankara/e-ticaret/', '/en/location/bursa/search-visibility/']) {
    const hero = read(path).match(/<\/h1>\s*<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '';
    assert.ok(hero, path);
    assert.match(hero, path.startsWith('/en/') ? /^An automotive supplier in Bursa can help engineers check part compatibility/ : /^(Ankara|Bursa) pazarında amaç, /, path);
    assert.doesNotMatch(hero, /Ankara’daki B2B|B2B (sites|businesses) in Ankara|\$\{/);
  }
});
