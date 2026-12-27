import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const files=['QctCommerceV2','QctCommerceV2En','AzerbaijaniHome'];
for (const f of files) test(`${f} retains the native hero and calculator with one integrated visual`,()=>{
 const code=readFileSync(`src/components/${f}.astro`,'utf8');
 assert.equal((code.match(/<section class="qct-hero"/g)||[]).length,1);
 assert.equal((code.match(/<HeroVisual /g)||[]).length,1);
 assert.ok(code.indexOf('<HeroVisual ')>code.indexOf('<section class="qct-hero"'));
 assert.ok(code.indexOf('<HeroVisual ')<code.indexOf('<aside class="qct-calculator"'));
 assert.ok(!code.includes('<UltraHighlights'));
});
