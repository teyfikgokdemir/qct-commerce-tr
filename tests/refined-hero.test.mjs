import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const files=['QctCommerceV2','QctCommerceV2En','AzerbaijaniHome'];
for (const f of files) test(`${f} retains the native hero and calculator with one integrated visual`,()=>{
 const code=readFileSync(`src/components/${f}.astro`,'utf8');
 assert.equal((code.match(/<section class="qct-hero"/g)||[]).length,1);
 assert.equal((code.match(/<HeroVisual /g)||[]).length,1);
 assert.ok(code.indexOf('<HeroVisual ')>code.indexOf('<section class="qct-hero"'));
 assert.ok(code.indexOf('<HeroVisual ')>code.indexOf('</aside>'), 'visual follows calculator in document order');
 assert.ok(!code.includes('<UltraHighlights'));
});

test('falling visual uses one composited movement with fixed travel and a single live object',()=>{
 const css=readFileSync('public/styles/refined-hero.css','utf8');
 const fall=css.slice(css.indexOf('.qct-u-drop-layer{position:fixed'));
 assert.ok(!/perspective:|preserve-3d|rotate[XY]\(|translateZ\(|filter:drop-shadow/.test(fall));
 assert.ok(fall.includes('var(--fall-distance)'));
 const js=readFileSync('public/scripts/ultra-drop.js','utf8');
 assert.ok(js.includes('layer.replaceChildren(item)'));
 assert.ok(js.includes("style.setProperty('--fall-distance'"));
});
test('mobile feature strip is unified and native pickers settle before motion starts',()=>{
 const css=readFileSync('public/styles/refined-hero.css','utf8');
 const js=readFileSync('public/scripts/ultra-drop.js','utf8');
 assert.ok(css.includes('qct-edge-benefits article+article'));
 assert.ok(css.includes('cubic-bezier(.35,.05,.65,.85)'));
 assert.ok(js.includes('await settlePicker()'));
 assert.ok(js.includes('requestAnimationFrame'));
});
