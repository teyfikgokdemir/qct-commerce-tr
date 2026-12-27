import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const glass = readFileSync(new URL('../public/styles/glass-navbar.css', import.meta.url), 'utf8');
const layout = readFileSync(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');

test('the active mobile glass header and drawer use the approved cream/cherry palette', () => {
  assert.match(layout, /styles\/glass-navbar\.css/);
  assert.match(glass, /#qctm-panel\s*\{[\s\S]*?background:\s*rgba\(247,243,236,\.94\)\s*!important/);
  assert.match(glass, /\.qctm-bottom\s*\{[^\n]*background:\s*linear-gradient\(180deg,#f7f3ec00,#f7f3ec 25%\)/);
  assert.match(glass, /\.qctm-group-toggle small\s*\{\s*color:#665e54\s*!important/);
  assert.match(glass, /\.qctm-project\s*\{\s*background:#b4233c\s*!important;color:#fff/);
});
