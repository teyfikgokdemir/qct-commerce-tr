import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {blogLocaleClusters} from '../src/data/locale-parity.js';
const roots=['search-console','ai-alisveris','merchant-center','turkiye-e-ticaret-2027'];
test('four new trend topics have reciprocal routes, source links and original article layout',()=>{
 const newClusters=blogLocaleClusters.filter(c=>roots.some(s=>c.tr.startsWith('/blog/'+s)));
 assert.equal(newClusters.length,4);
 for(const c of newClusters)for(const [locale,route] of Object.entries(c)){
  const html=readFileSync('dist'+route+'index.html','utf8');
  assert.ok(html.includes('class="qct-article'),route);
  assert.ok(html.includes('2026-12-27'),route);
  assert.match(html,/data-editorial-sources/,route);
  assert.match(html,/<a href="https:\/\/(developers\.google\.com|support\.google\.com|help\.shopify\.com|www\.shopify\.com|ticaret\.gov\.tr)\//,route);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,route);
 }
});
