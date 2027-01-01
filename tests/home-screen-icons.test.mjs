import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFileSync(new URL(path.replace(/^\//, ''), dist));

test('the manifest and Apple home icon are linked from all three language pages', () => {
  for (const page of ['index.html', 'en/index.html', 'az/index.html']) {
    const html = read(page).toString('utf8');
    assert.ok(html.includes('/favicon.svg?v=20261221-1'));
    assert.ok(html.includes('/images/favicon-32.webp?v=20261221-1'));
    assert.match(html, /<link[^>]+rel="manifest"[^>]+href="\/site\.webmanifest"/);
    assert.match(html, /<link[^>]+rel="apple-touch-icon"[^>]+href="\/icons\/commerce-pwa-180\.png"/);
  }
});

function checkSquarePng(path, size) {
  const png = read(path);
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.subarray(12, 16).toString('ascii'), 'IHDR');
  assert.equal(png.readUInt32BE(16), size);
  assert.equal(png.readUInt32BE(20), size);
}

test('home-screen icons are real PNG files at their declared sizes', () => {
  const manifest = JSON.parse(read('site.webmanifest'));
  assert.equal(manifest.name, 'QCT Commerce');
  assert.equal(manifest.start_url, '/');
  assert.equal(manifest.id, '/');
  assert.equal(manifest.display, 'standalone');
  for (const size of [192, 512]) {
    const icon = manifest.icons.find((item) => item.sizes === size + 'x' + size);
    assert.ok(icon);
    assert.equal(icon.type, 'image/png');
    assert.equal(icon.src, '/icons/commerce-pwa-'+size+'.png');
    checkSquarePng(new URL(icon.src, 'https://qctcommerce.com').pathname, size);
  }
  checkSquarePng('icons/commerce-pwa-180.png', 180);
});

test('all three Adakçı case pages display the campaign screenshot', () => {
  for (const page of ['calismalar/adakci/index.html','en/work/adakci/index.html','az/isler/adakci/index.html']) {
    const html = read(page).toString('utf8');
    assert.match(html, /<img[^>]+src="\/images\/work\/adakci\/adakci-ozha-cover\.jpg"/);
  }
});
