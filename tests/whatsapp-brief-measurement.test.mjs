import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import { whatsappBase, whatsappSource } from '../src/lib/whatsapp-source.mjs';

const source = readFileSync(new URL('../src/components/LeadQualificationForm.astro', import.meta.url), 'utf8');
const script = source.match(/<script is:inline[^>]*>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'Expected the rendered brief script');

function fixture(isEnglish, valid = true) {
  const events = [], windows = [], handlers = new Map();
  const button = { disabled: true };
  const values = { business: isEnglish ? 'Exporter' : 'İhracatçı', market: 'Germany' };
  class HTMLFormElement {
    querySelector(selector) {
      if (selector === '[data-brief-submit]') return button;
      const key = selector.match(/data-brief-field="([^"]+)"/)?.[1];
      return key && values[key] ? { value: values[key] } : null;
    }
    addEventListener(name, callback) { handlers.set(name, callback); }
    reportValidity() { return valid; }
  }
  const form = new HTMLFormElement();
  vm.runInNewContext(script, {
    document: { querySelector: () => form }, HTMLFormElement, isEnglish, whatsappBase, sourceLabel: whatsappSource(isEnglish ? 'en' : 'tr'),
    window: {
      open: (...args) => windows.push(args),
      qctTrackEvent: (name, props) => events.push([name, props.form_name, Object.keys(props)]),
    },
  });
  assert.equal(button.disabled, false);
  return {
    start: () => handlers.get('input')(),
    submit: () => handlers.get('submit')({ preventDefault() {} }),
    events, windows,
  };
}
for (const isEnglish of [false, true]) {
  test(`${isEnglish ? 'EN' : 'TR'} brief tracks a WhatsApp handoff, never a submitted form or a lead`, () => {
    const f = fixture(isEnglish);
    f.start();
    f.start();
    f.submit();
    assert.deepEqual(f.events, [
      ['form_start','project_brief',['form_name']],
      ['whatsapp_click','project_brief',['form_name']],
    ]);
    assert.equal(f.windows.length, 1);
    const [target, context, features] = f.windows[0];
    const url = new URL(target);
    assert.equal(url.hostname, 'wa.me');
    assert.equal(url.pathname, '/905326226336');
    assert.ok(url.searchParams.get('text').endsWith(isEnglish ? 'Source: qctcommerce.com' : 'Kaynak: qctcommerce.com'));
    assert.match(url.searchParams.get('text'), /Germany/);
    assert.match(url.searchParams.get('text'), isEnglish ? /Business type: Exporter/ : /İşletme türü: İhracatçı/);
    assert.deepEqual([context,features],['_blank','noopener,noreferrer']);
  });
}
test('an invalid brief sends no handoff event and opens no chat', () => {
  const f = fixture(false, false);
  f.submit();
  assert.deepEqual(f.events, []);
  assert.deepEqual(f.windows, []);
});
