import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {hasServicePrice} from '../scripts/pricing-verification.mjs';
const read = path => readFileSync(path,'utf8');
test('approved 2027 Türkiye starting prices are consistent in both localized pricing pages and calculator',()=>{
  for (const [page,home,names] of [
    ['dist/fiyatlar/index.html','dist/index.html',['Kişisel / portföy sitesi','Kurumsal web sitesi','Çok dilli kurumsal site','E-ticaret — giriş paketi','E-ticaret — kapsamlı','Mevcut site yenileme','SEO Care','Dinamik SEO','SEO Growth']],
    ['dist/en/pricing/index.html','dist/en/index.html',['Personal / portfolio website','Corporate website','Multilingual corporate website','E-commerce website','Comprehensive e-commerce','Website redesign','SEO Care','Dynamic SEO','SEO Growth']]
  ]){
    const html=read(page), homepage=read(home);
    const prices=['9.900','14.900','24.900','24.900','49.900','12.900','5.900','9.900','14.900'];
    names.forEach((name,i)=>assert.ok(hasServicePrice(html,name,prices[i]+' TL'+(i>=6?(page.includes('/en/')?' / month':'/ay'):(page.includes('/en/')?'':i===2||i===4||i===5?'’den':''))),page+' '+name+' '+prices[i]));
    for(const [value,price] of Object.entries({corporate:14900,ecommerce:24900,personal:9900,refresh:12900,visibility:5900})){
      assert.match(homepage,new RegExp('<option[^>]*value="'+value+'"[^>]*data-base="'+price+'"'));
    }
    // Product-entry fee remains unchanged, even though SEO Care previously had the same fee.
    assert.match(homepage,/<option[^>]*value="100"[^>]*data-price="3990"/);
  }
});
