import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
const read = path => readFileSync(new URL(path, import.meta.url));
test('the layout links the brand icon, legacy favicon and iOS touch icon', () => {
  const html = read('../src/layouts/BaseLayout.astro').toString();
  assert.match(html, /rel="icon"[^>]*href="\/favicon\.svg/);
  assert.match(html, /rel="icon"[^>]*href="\/favicon\.ico/);
  assert.match(html, /rel="apple-touch-icon"[^>]*sizes="180x180"[^>]*href="\/apple-touch-icon\.png/);
});
test('the fallback is a real multi-size ICO and the touch icon is a 180px PNG', () => {
  const ico = read('../public/favicon.ico');
  assert.deepEqual([...ico.subarray(0,4)], [0,0,1,0]);
  const sizes = new Set(Array.from({length:ico.readUInt16LE(4)},(_,i)=>ico[6+16*i]));
  for (const size of [16,32,48]) assert(sizes.has(size));
  const png = read('../public/apple-touch-icon.png');
  assert.equal(png.subarray(1,4).toString(), 'PNG');
  assert.equal(png.readUInt32BE(16), 180);
  assert.equal(png.readUInt32BE(20), 180);
});
