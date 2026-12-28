import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('homepage commerce model is static, localized and within its transfer budget', () => {
  const css = read('src/styles/qct-commerce-motion.css');
  const component = read('src/components/CommerceExperience.astro') + read('src/components/CommerceComparison.astro');
  assert.ok(gzipSync(css).length <= 7500, 'motion CSS must remain below 7.5 KB gzip');
  assert.doesNotMatch(css, /\b@import\b|url\(/);
  assert.doesNotMatch(component, /client:|<iframe\b|<canvas\b/);
  assert.doesNotMatch(read('src/components/CommerceExperience.astro'), /<script\b/);
  assert.match(component, /IntersectionObserver/);
  assert.match(component, /document.hidden/);
  assert.match(css, /qct-work-marquee[^\n]*infinite/);
  assert.match(css, /data-showcase-running[^\n]*animation-play-state:running/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  for (const [locale, path, links] of [
    ['tr', 'dist/index.html', ['/yeni-nesil-web-altyapisi/', '/seo-geo/', '/e-ticaret/']],
    ['en', 'dist/en/index.html', ['/en/next-generation-web-foundation/', '/en/search-visibility/', '/en/ecommerce/']],
    ['az', 'dist/az/index.html', ['/az/yeni-nesil-veb-infrastrukturu/', '/az/seo-geo/', '/az/e-ticaret/']],
  ]) {
    const html = read(path);
    const model = html.match(/<section class="qct-system"[^>]*>[\s\S]*?<\/section>/)?.[0];
    assert.ok(model, locale + ': static model');
    assert.equal((model.match(/type="radio"/g) || []).length, 3);
    assert.equal((model.match(/data-system-panel=/g) || []).length, 3);
    assert.equal((model.match(/<h3\b/g) || []).length, 3);
    for (const href of links) assert.ok(model.includes('href="' + href + '"'), locale + ': ' + href);
    assert.equal((html.match(/<style\b[^>]*data-qct-motion-styles/g) || []).length, 1);
    assert.ok(html.includes('href="#qct-system-model"'));
    assert.ok(gzipSync(model).length <= 2200, locale + ': model HTML budget');
    const comparison = html.match(/<section class="qct-project-band"[^>]*>[\s\S]*?<\/section>/)?.[0];
    assert.ok(comparison, locale + ': portfolio HTML');
    assert.equal((comparison.match(/data-portfolio-project=/g) || []).length, 22);
    assert.equal((comparison.match(/data-project-copy\b/g) || []).length, 1);
    for (const project of ['adakci','artman','ctseg','qctstudio','olivon','mythborn','qctone','ramazan-bozkurt','bubivela','teyfikgokdemir','yzb-global-foods']) {
      assert.equal((comparison.match(new RegExp('data-portfolio-project="' + project + '"', 'g')) || []).length, 2);
    }

    const images = [...comparison.matchAll(/<img[^>]*src="(\/images\/work\/portfolio-mobile\/[^"]+)"[^>]*>/g)];
    assert.equal(images.length, 22, locale + ': 11 captures in both halves');
    assert.equal(new Set(images.map(([,src]) => src)).size, 11);
    assert.equal((comparison.match(/class="qct-project-band__phone"/g) || []).length, 22);
    for (const [tag] of images) {
      const width = Number(tag.match(/width="(\d+)"/)?.[1]);
      const height = Number(tag.match(/height="(\d+)"/)?.[1]);
      assert.ok(width > 0 && height > width, locale + ': portrait preview');
    }
    let bytes = 0;
    for (const src of new Set(images.map(([,src]) => src))) {
      const asset = readFileSync(new URL('../dist' + src, import.meta.url));
      assert.equal(asset.subarray(8,12).toString(), 'WEBP');
      assert.ok(asset.length < 65000);
      bytes += asset.length;
    }
    assert.ok(bytes <= 390000, locale + ': total unique preview transfer budget');
    assert.doesNotMatch(comparison, /<button|type="radio"|data-motion-toggle/);
    assert.doesNotMatch(model, /data-motion-toggle/);
    assert.equal((model.match(/<svg\b/g) || []).length,0);
    assert.equal((model.match(/class="qct-system-diagram qct-system-real-scene"/g) || []).length,3);
    for (const scene of ['web-luxury','search-luxury','marketplace-luxury']) assert.ok(model.includes('/images/ultra3d/'+scene+'.webp'), locale+': unique scene');
    assert.ok(gzipSync(comparison).length <= 2800, locale + ': showcase HTML budget');
  }
});

test('work indexes retain existing cases and render nine additional portfolio cards', () => {
  for (const path of ['dist/calismalar/index.html', 'dist/en/work/index.html', 'dist/az/isler/index.html']) {
    const html = read(path);
    assert.equal((html.match(/data-work-grid/g) || []).length, 1, path);
    assert.equal((html.match(/<article class="qct-work-card"/g) || []).length, 13, path);
    assert.equal((html.match(/data-portfolio-entry=/g) || []).length, 9, path);
    assert.equal((html.match(/qct-portfolio-card__placeholder">/g) || []).length, 0, path);
    assert.equal((html.match(/<img[^>]*src="\/images\/work\/portfolio-previews\//g) || []).length, 9, path);
    for (const name of ['CTSEG', 'QCT Studio', 'Olivon', 'Mythborn', 'QCTONE', 'Ramazan Bozkurt', 'Bubivela', 'Teyfik Gökdemir', 'YZB Global Foods']) assert.ok(html.includes(name), path + ': ' + name);
    const yzb = html.match(/<article[^>]*id="portfolio-yzb-global-foods"[\s\S]*?<\/article>/)?.[0];
    assert.ok(yzb, path + ': YZB reference card');
    assert.match(yzb, /href="https:\/\/yzbglobalfoods\.com\/"/);
    assert.match(yzb, /src="\/images\/work\/portfolio-previews\/yzb-global-foods\.webp"/);
    for (const id of ['adakci', 'artman', 'misima', 'headwear']) assert.ok(html.includes('/' + id + '/'), path + ': existing ' + id);
  }
});

test('portfolio schema, sitemap and discovery files reflect the localized published collection', () => {
  const origin = 'https://qctcommerce.com';
  const sitemap = read('dist/sitemap-0.xml');
  const short = read('dist/llms.txt');
  const full = read('dist/llms-full.txt');
  for (const path of ['/', '/en/', '/az/', '/calismalar/', '/en/work/', '/az/isler/']) {
    const node = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].find(match => match[1].includes(`<loc>${origin}${path}</loc>`));
    assert.ok(node, path + ': sitemap entry');
    assert.match(node[1], /<lastmod>\d{4}-\d{2}-\d{2}/, path + ': substantive update timestamp');
  }
  for (const path of ['/calismalar/', '/en/work/', '/az/isler/']) {
    const html = read('dist' + path + 'index.html');
    const data = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .map(([, json]) => JSON.parse(json)).find(entry => entry['@type'] === 'ItemList');
    assert.ok(data, path + ': portfolio ItemList');
    assert.equal(data.numberOfItems, 13);
    assert.equal(data.itemListElement.length, 13);
    for (const item of data.itemListElement) {
      const itemUrl = new URL(item.url);
      assert.equal(itemUrl.origin, origin);
      if (itemUrl.hash) assert.ok(html.includes(`id="${itemUrl.hash.slice(1)}"`), item.url);
      else assert.ok(read('dist' + itemUrl.pathname + 'index.html').includes('<h1'), item.url);
    }
    assert.ok(short.includes(origin + path) && full.includes(origin + path), path + ': discovery source links');
  }
  for (const doc of [short, full]) {
    assert.match(doc, /Bubivela/);
    assert.match(doc, /YZB Global Foods/);
    assert.match(doc, /Teyfik Gökdemir/);
    assert.match(doc, /\+90 850 241 08 89/);
  }
});
