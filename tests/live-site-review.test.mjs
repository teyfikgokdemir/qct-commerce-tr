import {test} from 'node:test';
import {chromium} from 'playwright';
import sharp from 'sharp';
test('public page review',async()=>{
const root='https://qctcommerce.com',out=(...v)=>console.log('REVIEW '+JSON.stringify(v));
for(const path of ["/en/location/adana/search-visibility/","/en/location/antalya/web-design/","/en/location/denizli/web-design/","/en/location/denizli/ecommerce/","/en/location/denizli/search-visibility/","/en/location/eskisehir/ecommerce/","/en/location/istanbul/web-design/","/en/location/kocaeli/search-visibility/","/en/location/konya/search-visibility/","/en/location/samsun/search-visibility/","/en/location/uk/web-design/","/lokasyon/adana/seo-geo/","/lokasyon/antalya/web-tasarim/","/lokasyon/denizli/web-tasarim/","/lokasyon/denizli/e-ticaret/","/lokasyon/denizli/seo-geo/","/lokasyon/eskisehir/e-ticaret/","/lokasyon/ingiltere/web-tasarim/","/lokasyon/istanbul/web-tasarim/","/lokasyon/kocaeli/seo-geo/","/lokasyon/konya/seo-geo/","/lokasyon/samsun/seo-geo/","/.well-known/ard.json","/.well-known/ai-catalog.json","/og-commerce-1200x630.jpg","/images/work/adakci/adakci-ozha-cover.jpg","/images/work/portfolio-previews/ctseg.webp","/images/work/portfolio-previews/bubivela.webp","/images/work/artman/artman-web-deneyimi.webp","/images/work/headwear/headwear-web-deneyimi.webp","/images/work/misima/misima-web-deneyimi.webp"]){
const r=await fetch(root+path);const html=await r.text();out('extra',path,r.status,r.headers.get('content-type'),html.match(/<meta[^>]+name="robots"[^>]+>/)?.[0],path.endsWith('json')?html.slice(0,190):'')
}
const xml=await(await fetch(root+'/sitemap-0.xml')).text(), paths=[...xml.matchAll(/<loc>https:\/\/qctcommerce\.com(\/[^<]*)<\/loc>/g)].map(m=>m[1]);
out('paths',paths.length);
const browser=await chromium.launch();
try{
const todo=[...paths],shots=[];
const examples=['/','/en/','/az/','/tr/araclar/','/tr/araclar/web-sitesi-fiyat-hesaplama/','/tr/araclar/e-ticaret-maliyet-hesaplama/','/tr/araclar/pazaryeri-komisyon-hesaplama/','/iletisim/','/hizmetler/','/az/xidmetler/','/en/services/','/fiyatlar/','/en/location/azerbaijan/','/calismalar/','/e-ticaret/'];
await Promise.all([1,2,3].map(async()=>{
const page=await browser.newPage({reducedMotion:'reduce',serviceWorkers:'block',deviceScaleFactor:.5});
await page.route('**/*',r=>new URL(r.request().url()).origin===root&&!['ping','media'].includes(r.request().resourceType())?r.continue():r.abort());
while(todo.length){
const path=todo.shift();
try{
await page.setViewportSize({width:1536,height:960});
const res=await page.goto(root+path,{waitUntil:'domcontentloaded',timeout:18000});
const data=await page.evaluate(async()=>{
await document.fonts.ready;
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],meta=n=>q('meta[name="'+n+'"],meta[property="'+n+'"]')?.content;
const schema=[];function walk(a){if(!a||typeof a!=='object')return;if(a['@type'])schema.push(a['@type']);Object.values(a).forEach(walk)}
all('script[type="application/ld+json"]').forEach(x=>{try{walk(JSON.parse(x.textContent))}catch{schema.push('ERROR')}});
const main=q('main')||document.body,body=main.innerText.replace(/\s+/g,' ');
let faq=0,missing=0,article=0,by=0,dates=0;
const clean=x=>x.toLowerCase().replace(/[^\p{L}\d]/gu,'');
const maintext=clean(main.textContent);
function check(a){if(!a||typeof a!=='object')return;if(a['@type']==='Question'){faq++;if(!maintext.includes(clean(a.name||'')))missing++}if(a['@type']==='Article'){article++;if(a.author)by++;if(a.dateModified||a.datePublished)dates++}Object.values(a).forEach(check)}
all('script[type="application/ld+json"]').forEach(x=>check(JSON.parse(x.textContent)));
return {faq,missing,article,by,dates,text:body.slice(0,3600),ctas:main.querySelectorAll('a[href*="wa.me"],a[href*="iletisim"],a[href*="/contact/"],a[href*="/elaqe/"]').length,
bad:all('main a').filter(e=>!e.innerText.trim()&&!e.ariaLabel&&!e.querySelector('img[alt]')).length,empty:all('main img[alt=""]').length,
switches:all('.qct-desktop-languages a').map(e=>e.pathname),foot:getComputedStyle(q('footer')).backgroundColor,faqvisible:main.querySelectorAll('details summary').length}
});
out('meta',path,data);
if(!examples.includes(path)&&!['/en/how-we-work/','/en/manufacturers/','/en/distributors-b2b/','/en/ecommerce-brands/','/en/exporters/','/en/web-design/','/seo-geo/','/en/contact/'].includes(path))continue;
for(const width of [1536,390]){
await page.setViewportSize({width,height:870});
const locator=page.locator('footer#colophon').first();
if(width===390 && path.includes('araclar')||width===390&&path==='/iletisim/'){
 await locator.evaluate(el=>window.scrollTo({top:el.offsetTop-110,behavior:'instant'}));
 await page.waitForTimeout(180);
 out('bottom',path,(await page.screenshot({type:'jpeg',quality:65})).toString('base64'));
}
const bad=await page.evaluate(()=>[...document.querySelectorAll('main h1,main h2,main h3')].filter(e=>e.clientWidth>40&&e.scrollWidth>e.clientWidth+3).map(e=>[e.innerText.slice(0,65),e.clientWidth,e.scrollWidth,e.parentElement.className,getComputedStyle(e).overflow]));
if(bad.length)out('overflow',path,width,bad);
if(width===1536 && bad.length){
const e=page.getByText(bad[0][0],{exact:false}).first();await e.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'})).catch(()=>{});
out('detail',path,(await sharp(await page.screenshot({type:'jpeg'})).resize(650).jpeg({quality:68}).toBuffer()).toString('base64'))
}
}
}catch(e){out('fail',path,e.message.slice(0,120))}
}
}));
}finally{await browser.close()}
});