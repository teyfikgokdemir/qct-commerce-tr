import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { whatsappHref } from '../src/lib/whatsapp-source.mjs';

const checks = [
  ['index.html', 'tr', 'Kaynak: qctcommerce.com'],
  ['en/index.html', 'en', 'Source: qctcommerce.com'],
  ['az/index.html', 'az', 'Mənbə: qctcommerce.com'],
  ['iletisim/index.html', 'tr', 'Kaynak: qctcommerce.com'],
  ['en/contact/index.html', 'en', 'Source: qctcommerce.com'],
  ['en/audit/index.html', 'en', 'Source: qctcommerce.com'],
];

for (const [file, lang, expected] of checks) {
  test(file + ' carries the localized website source in every existing WhatsApp anchor', () => {
    const html = readFileSync(new URL('../dist/' + file, import.meta.url), 'utf8');
    const urls = [...html.matchAll(/<a\b[^>]*\bhref="(https:\/\/wa\.me\/[^"]+)"/gi)].map(([, href]) => new URL(href));
    assert.ok(urls.length > 0, 'Expected at least one contact link');
    assert.ok(urls.every(url => url.pathname === '/908502410889' && url.searchParams.get('text')?.endsWith(expected)));
    const existing = 'Örnek & details / məlumat?';
    assert.equal(new URL(whatsappHref(lang, existing)).searchParams.get('text'), existing + '\n\n' + expected);
  });
}

// Check every rendered page, not merely the representative contact routes.
test('all static and generated WhatsApp links use the new destination and localized source', () => {
  const output = new URL('../dist/', import.meta.url);
  const pages = readdirSync(output, { recursive: true }).filter(file => file.endsWith('.html'));
  let total = 0;
  for (const file of pages) {
    const html = readFileSync(new URL(file, output), 'utf8');
    const urls = [...html.matchAll(/https:\/\/wa\.me\/(\d+)(?:\?text=([^"'\s<]+))?/g)];
    const locale = file.startsWith('az/') ? 'az' : file.startsWith('en/') ? 'en' : 'tr';
    const source = { tr: 'Kaynak: qctcommerce.com', en: 'Source: qctcommerce.com', az: 'Mənbə: qctcommerce.com' }[locale];
    for (const [, number, text] of urls) {
      total += 1;
      assert.equal(number, '908502410889', file + ': WhatsApp destination');
      if (text) assert.ok(decodeURIComponent(text).endsWith(source), file + ': localized source');
    }
  }
  assert.ok(pages.length > 300 && total > 300, 'Expected complete multilingual build coverage');
});
