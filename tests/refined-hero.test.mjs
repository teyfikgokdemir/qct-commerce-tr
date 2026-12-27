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


test('calculator retains the original clean form with no extra 3D overlay or visual',()=>{
 for(const f of files){
  const code=readFileSync('src/components/'+f+'.astro','utf8');
  assert.ok(!code.includes('QuoteVisual'));
 }
 const css=readFileSync('public/styles/refined-hero.css','utf8');
 assert.ok(!css.includes('qct-quote-visual'));
 assert.ok(!css.includes('qctUltraFall'));
 const hero=readFileSync('src/components/HeroVisual.astro','utf8');
 assert.ok(!hero.includes('ultra-drop.js')&&!hero.includes('quote-visual.js'));
});
test('system switches among three unique realistic scenes without vector diagrams',()=>{
 const code=readFileSync('src/components/CommerceExperience.astro','utf8');
 assert.ok(code.includes('qct-system-real-scene'));
 assert.ok(!code.includes('qct-node-drawing'));
 assert.ok(code.includes('web-luxury.webp')&&code.includes('search-luxury.webp')&&code.includes('marketplace-luxury.webp'));
});
