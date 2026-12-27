import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const amounts = [3900,5900,3900,1490,4900,2990];
const localized = n => new Intl.NumberFormat('tr-TR').format(n) + ' TL';
const read = p => readFileSync(p,'utf8');

test('all six TRY add-ons share a single price catalog and render the same amount on homepage and price list', async () => {
  const {tryAddons, tryPrice} = await import('../src/lib/try-addons.mjs');
  assert.deepEqual(Object.values(tryAddons), amounts);
  assert.equal(tryPrice(tryAddons.analytics), '1.490 TL');
  for (const [home, pricing] of [
    ['dist/index.html','dist/fiyatlar/index.html'],
    ['dist/en/index.html','dist/en/pricing/index.html']
  ]) {
    const labels = [...read(home).matchAll(/<label class="qct-check"><input[^>]*value="(\d+)"[^>]*data-addon[^>]*>\s*<span>[\s\S]*?<small>\+([^<]+)<\/small><\/span><\/label>/g)];
    assert.deepEqual(labels.map(x => Number(x[1])), amounts, home);
    assert.deepEqual(labels.map(x => x[2]), amounts.map(localized), home);
    const cards = [...read(pricing).matchAll(/<article[^>]*data-try-addon="([^"]+)"[^>]*>[\s\S]*?<strong[^>]*>([^<]+)<\/strong>[\s\S]*?<\/article>/g)];
    assert.equal(cards.length, 6, pricing);
    assert.deepEqual(Object.fromEntries(cards.map(x=>[x[1],x[2]])), Object.fromEntries(Object.entries(tryAddons).map(([k,n])=>[k,localized(n)])), pricing);
  }
});
