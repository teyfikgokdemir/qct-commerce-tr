import {test} from 'node:test';
import {chromium} from 'playwright';
import sharp from 'sharp';
test('public page review',async()=>{
const root='https://qctcommerce.com',out=(...v)=>console.log('REVIEW '+JSON.stringify(v));
for(const path of ['/robots.txt','/llms.txt','/llms-full.txt','/sitemap.xml','/sitemap-index.xml','/sitemap-0.xml','/en/llms.txt','/az/llms.txt','/non-existent-qct-audit-404/']){
const r=await fetch(root+path),s=await r.text();
out('file',path,r.status,r.url,r.headers.get('content-type'),s.length,s.slice(0,path==='/robots.txt'?3000:250),s.match(/<lastmod>/g)?.length,[...new Set(s.match(/https:\/\/qctcommerce\.com\/[^\s)<>"]*/g))].slice(0,path.includes('llms')?600:2))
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
return {lang:document.documentElement.lang,title:document.title,desc:meta('description'),robots:meta('robots'),canonical:q('link[rel=canonical]')?.href,alt:all('link[hreflang]').map(x=>[x.hreflang,x.href]),h1:all('h1').map(x=>x.innerText),schema:[...new Set(schema.flat())],og:meta('og:image'),ogTitle:meta('og:title'),ogDesc:meta('og:description'),twitter:meta('twitter:card'),foot:q('footer#colophon')?.className,links:[...new Set(all('a[href]').filter(x=>x.origin===location.origin).map(x=>x.pathname+x.hash))],ids:all('[id]').map(x=>x.id),missingAlt:all('img:not([alt])').length,broken:all('img').filter(x=>x.complete&&!x.naturalWidth&&x.src).map(x=>x.src),length:body.length,text:body.slice(0,430),faq:main.querySelectorAll('details').length,hero:getComputedStyle(q('main h1')?.closest('section,header')||main).backgroundImage.includes('/atlas/')}
});
data.status=res.status();data.final=page.url();data.xr=res.headers()['x-robots-tag'];
const issues=[];
for(const width of [1536,390]){
if(width===390)await page.setViewportSize({width,height:844});
const flags=await page.evaluate(async()=>{
await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
const f=[];
if(document.documentElement.scrollWidth>innerWidth+1)f.push('wide');
for(const x of document.querySelectorAll('main h1,main h2,main h3,main p,main li,footer a')){
const b=x.getBoundingClientRect(),st=getComputedStyle(x);
if(b.width<45||x.closest('[hidden],[aria-hidden=true],.ticker-track,.qct-marquee,.qctm-panel,.sr-only'))continue;
let reason=b.left< -3||b.right>innerWidth+3||x.scrollWidth>x.clientWidth+4?'overflow':x.matches('h1,h2')&&b.height>parseFloat(st.lineHeight)*(innerWidth<600?5.2:3.2)?'long':x.matches('li')&&st.textAlign==='center'&&st.listStyleType!=='none'?'bullet':'';
if(reason)f.push([reason,x.tagName,x.innerText.slice(0,38)])
}
return f.slice(0,7)
});if(flags.length)issues.push([width,flags]);
if(examples.includes(path)){
const footer=await page.locator('footer#colophon').first().boundingBox();
if(footer){
const pic=await page.screenshot({clip:{x:0,y:footer.y+await page.evaluate(()=>scrollY),width,height:Math.min(footer.height,1600)},type:'jpeg',timeout:6000}).catch(()=>null);
if(pic)out('foot',path,width,(await sharp(pic).resize({width:320,height:440,fit:'inside'}).jpeg({quality:60}).toBuffer()).toString('base64'));
}
out('pic',path,width,(await sharp(await page.screenshot({type:'jpeg'})).resize({width:480,height:410,fit:'inside'}).jpeg({quality:64}).toBuffer()).toString('base64'))
}
}
out('page',path,data,issues);
}catch(e){out('fail',path,e.message.slice(0,120))}
}
}));
}finally{await browser.close()}
});