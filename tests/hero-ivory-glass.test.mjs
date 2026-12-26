import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const assetPath = 'images/qct-commerce-2026/qct-hero-ivory-glass.webp';

test('ivory glass hero is a decorative layer only on the shared localized homepage grid', () => {
  const css = read('public/styles/commerce-palette.css');
  const selector = 'html body #primary .qct-motion-home > section.qct-hero > .qct-hero-grid::before';
  const layers = css.split(selector + ' {').slice(1);
  assert.equal(layers.length, 2, 'desktop and restrained mobile decoration');
  for (const layer of layers) {
    const rule = layer.split('}')[0];
    assert.ok(rule.includes('/' + assetPath), 'same optimized decoration');
    assert.doesNotMatch(rule, /(?:^|;)\s*(?:display|grid-template-columns|font-size|padding|margin)\s*:/);
  }
  assert.match(layers[0], /pointer-events:none/);
  assert.match(layers[1], /height:540px/);
  assert.match(layers[1], /32% top\/auto 540px/);
  assert.doesNotMatch(layers[1], /rgba\(247,243,236,\.82\)|rgba\(247,243,236,\.92\)/);
  assert.match(css, /@media\(max-width:760px\)\s*\{\s*html body #primary \.qct-motion-home/);
  assert.match(read('src/layouts/BaseLayout.astro'), /commerce-palette\.css\?v=20261226-ivory-hero-mobile/);
});

test('hero artwork is an optimized real WebP within the 60 KB decoration budget', () => {
  const asset = readFileSync(new URL('../public/' + assetPath, import.meta.url));
  assert.equal(asset.subarray(0, 4).toString(), 'RIFF');
  assert.equal(asset.subarray(8, 12).toString(), 'WEBP');
  assert.ok(asset.length <= 60 * 1024);
});
