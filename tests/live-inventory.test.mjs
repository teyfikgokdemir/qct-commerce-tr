import {test} from 'node:test';
import {chromium} from 'playwright';
import sharp from 'sharp';
test('visual inventory',async()=>{
 const origin='https://qctcommerce.com';
 const xml=await(await fetch(origin+'/sitemap-0.xml')).text();
 const paths=[...new Set([...xml.matchAll(/<loc>https:\/\/qctcommerce\.com(\/[^<]*)<\/loc>/g)].map(m=>m[1]).filter(s=>s.endsWith('/')))];
 if(paths.length<50)throw Error('sitemap unavailable');
 const browser=await chromium.launch();
 try{
 for(const width of [1536,390]){
 const ctx=await browser.newContext({viewport:{width,height:width===390?844:940},deviceScaleFactor:.25,reducedMotion:'reduce',serviceWorkers:'block'});
 const todo=paths.map((path,i)=>({path,i})), shots=[], flags=[], done=[];
 await Promise.all([1,2,3].map(async()=>{
 const page=await ctx.newPage();
 await page.route('**/*',r=>{const u=new URL(r.request().url());return u.origin===origin&&!['media','ping'].includes(r.request().resourceType())?r.continue():r.abort()});
 while(todo.length){
 const {path,i}=todo.shift();
 try{
 const res=await page.goto(origin+path,{waitUntil:'domcontentloaded',timeout:16000});
 if(!res.ok())throw Error(res.status());
 const errors=await page.evaluate(async()=>{
 await document.fonts.ready;
 const out=[];
 if(location.pathname.includes('/web-sitesi-fiyat-hesaplama/'))console.log('CALC',innerWidth,document.documentElement.scrollWidth,document.querySelector('link[href*=showcase]')?.href);
 if(document.documentElement.scrollWidth>innerWidth+1)out.push('wide '+document.documentElement.scrollWidth);
 for(const e of document.querySelectorAll('main h1,main h2,main h3,main p,main a.button')){
 const r=e.getBoundingClientRect();
 if(!r.width||e.closest('[hidden],.sr-only,[aria-hidden=true]'))continue;
 if(r.right>innerWidth+2||r.left< -2||e.scrollWidth>e.clientWidth+3&&e.clientWidth>50||e.matches('h1,h2')&&r.height>parseFloat(getComputedStyle(e).lineHeight)*(innerWidth>800?3.2:5.2))out.push(e.tagName+' '+e.innerText.slice(0,34))
 }
 return out.slice(0,4);
 });
 if(path.includes('/web-sitesi-fiyat-hesaplama/'))console.log('CALC',width,await page.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('link[href*=showcase]')?.href,getComputedStyle(document.querySelector('.calc__shell')).gridTemplateColumns]));
 if(errors.length)flags.push([path,errors]);
 if(path==='/en/')console.log('HERO',width,(await page.locator('.qct-system-heading').screenshot({type:'jpeg',scale:'css',timeout:5000})).toString('base64'));
 const pic=await page.screenshot({fullPage:true,type:'jpeg',quality:68,timeout:12000});
 const w=width===390?44:92;
 const input=await sharp(pic).resize(w,310,{fit:'contain',position:'top',background:'#626262'}).jpeg().toBuffer();
 shots.push({input,i});done.push(path)
 }catch(e){flags.push([path,'FAILED '+e.message.slice(0,60)])}
 }
 }));
 console.log('INVENTORY',width,paths.length,done.length,JSON.stringify(flags));
 console.log('INDEX',width,JSON.stringify(paths));
 const w=width===390?44:92;
 for(let n=0;n<paths.length;n+=48){
 let tiles=shots.filter(o=>o.i>=n&&o.i<n+48).map(({i,input})=>({input,left:(i-n)%12*w,top:Math.floor((i-n)/12)*310}));
 if(tiles.length){
 const data=await sharp({create:{width:w*12,height:1240,channels:3,background:'#333'}}).composite(tiles).jpeg({quality:48}).toBuffer();
 console.log('SHEET',width,n,data.toString('base64'))
 }}
 await ctx.close()
 }
 }finally{await browser.close()}
});