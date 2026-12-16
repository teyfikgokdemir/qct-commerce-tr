import { readFileSync } from 'node:fs';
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
    assert.ok(urls.every(url => url.pathname === '/905326226336' && url.searchParams.get('text')?.endsWith(expected)));
    const existing = 'Örnek & details / məlumat?';
    assert.equal(new URL(whatsappHref(lang, existing)).searchParams.get('text'), existing + '\n\n' + expected);
  });
}
