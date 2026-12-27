import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
const read=p=>readFileSync(p,'utf8');
test('integrated hero preserves the complete localized quote calculator and production links',()=>{
 for(const [locale ,file,anchor,form] of [['tr','dist/index.html','fiyat-hesapla','data-price-form'],['en','dist/en/index.html','fiyat-hesapla','data-price-form'],['az','dist/az/index.html','qiymet-hesabla','data-az-price-form']]){
 const html=read(file);assert.equal((html.match(/<h1\b/g)||[]).length,1,locale);
 const hero=html.indexOf('data-ultra-hero');const calculator=html.indexOf('id="'+anchor+'"');assert.ok(hero>=0&&calculator>hero,locale);
 assert.ok(html.includes('href="#'+anchor+'"')&&html.includes(form),locale);
 assert.ok(html.includes('wa.me/908502410889')&&html.includes('data-qct-brand-film')&&html.includes('qct-system-model'),locale);
 assert.equal((html.match(/data-u-chapter="[012]"/g)||[]).length,3,locale);assert.equal((html.match(/class="qct-u-service-row"/g)||[]).length,5,locale);
 }
});
test('3D presentation keeps the approved animation period and reduced motion fallback',()=>{
 const css=read('public/styles/ultra-3d.css'),js=read('public/scripts/ultra-drop.js');
 assert.match(css,/qctUltraFall 2\.55s/);assert.match(css,/prefers-reduced-motion:reduce/);assert.match(js,/setTimeout\(clear,3600\)/);
 assert.ok(gzipSync(css).length<8000,'scoped design CSS budget');
});
