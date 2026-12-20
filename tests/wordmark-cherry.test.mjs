import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('all site-visible wordmarks use the scoped cherry variants without changing the organization logo', () => {
  const header = read('src/components/Header.astro');
  const footer = read('src/components/Footer.astro');
  const mobile = read('src/components/MobileMenu.astro');
  const metadata = read('src/layouts/BaseLayout.astro');
  assert.match(header, /qct-commerce-horizontal-light-cherry-v1\.webp/);
  assert.match(footer, /qct-commerce-horizontal-dark-cherry-v1\.webp/);
  assert.match(footer, /qct-commerce-primary-dark-cherry-v1\.webp/);
  for (const component of [header, mobile]) assert.match(component, /<span class="qct-brand-q">Q<\/span>CT COMMERCE/);
  assert.match(metadata, /\/images\/qct-commerce-primary-dark\.webp/);
  assert.doesNotMatch(metadata, /primary-dark-cherry/);
});

test('homepage system uses warm highlighted paths and keeps its existing dark diagram base', () => {
  const motion = read('src/styles/qct-commerce-motion.css');
  assert.match(motion, /\.qct-system-diagram\{[^\n]*#502232,transparent 70%\),#0a1429;/);
  assert.match(motion, /\.qct-illustration-line\{stroke:#ffc2cc/);
  assert.match(motion, /\.qct-system-rail\{[^\n]*background:#b85d6f/);
});

test('floating WhatsApp uses the shared cherry colors but keeps its original SVG and status dot', () => {
  const css = read('public/styles/commerce-palette.css');
  const component = read('src/components/WhatsAppButton.astro');
  assert.match(css, /\.qct-floating-action\.qct-whatsapp\s*\{\s*background: var\(--home-cherry\) !important/);
  assert.match(css, /\.qct-floating-action\.qct-whatsapp:is\(:hover, :focus-visible\)\s*\{\s*background: var\(--home-cherry-hover\)/);
  assert.match(component, /\.qct-whatsapp::after \{\s*background: #22c55e/);
  assert.match(component, /\.qct-whatsapp svg \{[\s\S]*?fill: currentColor/);
});
