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
    assert.equal((comparison.match(/data-portfolio-project=/g) || []).length, 18);
    assert.equal((comparison.match(/data-project-copy\b/g) || []).length, 1);
    for (const project of ['adakci','artman','ctseg','qctstudio','olivon','mythborn','qctone','ramazan-bozkurt','babyloviess']) {
      assert.equal((comparison.match(new RegExp('data-portfolio-project="' + project + '"', 'g')) || []).length, 2);
    }
    assert.doesNotMatch(comparison, /<button|type="radio"|data-motion-toggle/);
    assert.doesNotMatch(model, /data-motion-toggle/);
    assert.equal((model.match(/<svg\b/g) || []).length,9);
    assert.ok(gzipSync(comparison).length <= 2800, locale + ': showcase HTML budget');
  }
});

test('work indexes retain existing cases and render seven additional portfolio cards', () => {
  for (const path of ['dist/calismalar/index.html', 'dist/en/work/index.html', 'dist/az/isler/index.html']) {
    const html = read(path);
    assert.equal((html.match(/data-portfolio-entry=/g) || []).length, 7, path);
    for (const name of ['CTSEG', 'QCT Studio', 'Olivon', 'Mythborn', 'QCTONE', 'Ramazan Bozkurt', 'Babyloviess']) assert.ok(html.includes(name), path + ': ' + name);
    for (const id of ['adakci', 'artman', 'misima', 'headwear']) assert.ok(html.includes('/' + id + '/'), path + ': existing ' + id);
  }
});
