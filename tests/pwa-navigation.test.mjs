import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import vm from 'node:vm';
import {chromium,webkit} from 'playwright';
const source=fs.readFileSync(new URL('../public/sw.js',import.meta.url),'utf8');
function handler(fetcher){let h;vm.runInNewContext(source,{URL,Response,fetch:fetcher,self:{location:{origin:'https://qctcommerce.com'},addEventListener:(n,x)=>{if(n==='fetch')h=x}}}); return (url,method='GET',mode='navigate')=>{let p; h({request:{url,method,mode},respondWith:x=>p=x});return p;};}
test('navigation is network-only, localized fallback and bypasses all private or non-navigation requests',async()=>{
 const fail=handler(async()=>{throw Error('offline')});
 for (const [p,lang] of [['/','tr'],['/en/','en'],['/az/','az']]){
  const r=await fail('https://qctcommerce.com'+p);assert.equal(r.status,503);assert.equal(r.headers.get('Cache-Control'),'no-store');assert.match(await r.text(),new RegExp('lang="'+lang+'"'));
 }
 for(const [url,m,mode] of [['https://qctcommerce.com/api/quote','GET','navigate'],['https://qctcommerce.com/admin/','GET','navigate'],['https://qctcommerce.com/en/?private=1','GET','navigate'],['https://qctcommerce.com/','POST','navigate'],['https://qctcommerce.com/','GET','cors'],['https://other.example/','GET','navigate']]) assert.equal(fail(url,m,mode),undefined);
 const original=new Response('same',{status:404}); assert.equal(await handler(async()=>original)('https://qctcommerce.com/'),original);
});
test('Chromium and WebKit register and recover, with no cached data', {timeout:120000}, async()=>{
 const root=path.resolve('dist'), blocked=new Set();
 const mime={html:'text/html; charset=utf-8',js:'application/javascript',webmanifest:'application/manifest+json',png:'image/png',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2'};
 const server=http.createServer((req,res)=>{
  let p=new URL(req.url,'http://localhost').pathname;
  if(blocked.has(p)){req.socket.destroy();return}
  if(p.endsWith('/'))p+='index.html';
  const file=path.resolve(root,'.'+p);
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404).end();return}
  res.setHeader('Content-Type',mime[p.split('.').pop()]||'application/octet-stream');res.setHeader('Cache-Control','no-store');fs.createReadStream(file).pipe(res);
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 try{
 for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await engine.launch();
  try{
   const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
   await context.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
   const page=await context.newPage(); assert.equal((await page.goto(origin+'/')).status(),200);
   await page.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:15000});
   assert.equal(await page.locator('link[rel="manifest"]').count(),1);
   assert.equal(await page.locator('link[rel="apple-touch-icon"]').count(),1);
   if(name==='chromium'){const cdp=await context.newCDPSession(page);assert.deepEqual((await cdp.send('Page.getInstallabilityErrors')).installabilityErrors,[]);await context.setOffline(true)}
   else for(const p of ['/','/en/','/az/'])blocked.add(p);
   for(const [p,copy] of [['/en/','No internet connection'],['/az/','İnternet bağlantısı yoxdur'],['/','İnternet bağlantısı yok']]){
    const res=await page.goto(origin+p); assert.equal(res.status(),503);assert.equal(await page.locator('h1').innerText(),copy);assert.equal(await page.locator('form').count(),0);
   }
   blocked.clear();if(name==='chromium')await context.setOffline(false);
   assert.equal((await page.goto(origin+'/en/')).status(),200);assert.deepEqual(await page.evaluate(()=>caches.keys()),[]);await context.close();
   console.log(name+': install, TR/EN/AZ disconnect and recovery PASS');
  }finally{await browser.close()}
 }
 }finally{server.close()}
});
