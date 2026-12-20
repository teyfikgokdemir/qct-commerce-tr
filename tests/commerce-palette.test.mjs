import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('the shared palette loads last on every public page that uses BaseLayout', () => {
  const files = readdirSync(new URL('../dist/', import.meta.url), { recursive: true }).filter(path => path.endsWith('.html'));
  assert.ok(files.length > 100, 'check the complete built site');
  let regularPages = 0;
  for (const path of files) {
    const html = read('dist/' + path);
    const titanium = html.indexOf('href="/styles/titanium.css?v=');
    assert.ok(titanium >= 0, path + ': public page uses the shared layout');
    const palette = html.indexOf('href="/styles/commerce-palette.css?v=');
    assert.ok(palette > titanium, path + ': palette order');
    if (html.includes('id="masthead"')) {
      ++regularPages;
      assert.match(html, /<img src="\/images\/qct-commerce-horizontal-light-cherry-v1\.webp" alt="QCT Commerce"/, path);
    }
  }
  assert.ok(regularPages > 100, 'check brand wordmark across the localized website');
});

test('shared color assets use the approved cream, charcoal, cherry and white', () => {
  const css = read('dist/styles/commerce-palette.css');
  for (const [token, color] of Object.entries({cream:'#f7f3ec', ink:'#211f1c', cherry:'#b4233c', white:'#fff'})) {
    assert.match(css, new RegExp('--home-' + token + ':\\s*' + color + '(?:;|\\s)', 'i'));
  }
});
