import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import sharp from "sharp";
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

test('Sitemap pages fit desktop and mobile and use the shared footer', {timeout:420000}, async()=>{
  const root=path.resolve('dist');
  const paths=[...fs.readFileSync('dist/sitemap-0.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
  assert.ok(paths.length>300);
  const server=http.createServer((req,res)=>{
    let name=new URL(req.url,'http://localhost').pathname;
    if(name.endsWith('/')) name+='index.html';
    const file=path.resolve(root,'.'+name);
    if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404).end();return}
    const mime={html:'text/html;charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',woff2:'font/woff2'};
    res.setHeader('Content-Type',mime[name.split('.').pop()]||'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch();
  const problems=[];
  try{
    const queue=paths.slice();
    await Promise.all(Array.from({length:4},async()=>{
      const page=await browser.newPage({reducedMotion:'reduce'});
      await page.route('**/*',r=>r.request().url().startsWith(origin+'/')&&r.request().resourceType()!=='media'?r.continue():r.abort());
      while(queue.length){
        const url=queue.shift();
        await page.setViewportSize({width:1536,height:940});
        const result=await page.goto(origin+url,{waitUntil:'load'});
        assert.ok(result.ok(),url);
        for(const width of [1536,390]){
          if(width===390)await page.setViewportSize({width,height:844});
          const issues=await page.evaluate(async()=>{
            await document.fonts.ready;
            await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
            const errors=[];
            if(document.documentElement.scrollWidth>innerWidth+2)errors.push('horizontal overflow');
            if(document.querySelectorAll('#colophon.site-footer--editorial').length!==1)errors.push('footer');
            if(document.querySelectorAll('h1').length!==1)errors.push('h1');
            for(const el of document.querySelectorAll('main h1,main h2,main h3')){
              if(el.clientWidth>40&&el.scrollWidth>el.clientWidth+4)errors.push(el.textContent.trim().slice(0,65));
            }
            return errors;
          });
          if(['/','/az/','/en/','/en/location/adana/ecommerce/','/en/how-we-work/','/tr/araclar/'].includes(url)){
            console.log('SHOT',url,width,(await sharp(await page.screenshot()).resize({width:width===390?230:480}).jpeg({quality:65}).toBuffer()).toString('base64'));
          }
          if(width===1536){
            const [title,desc,image]=await page.evaluate(()=>[document.title,document.querySelector('meta[name=description]')?.content,document.querySelector('meta[property="og:image"]')?.content]);
            if(title.length>65||desc?.length>165)console.log('METAINFO',JSON.stringify([url,title,desc]));
            if(image?.includes('/social/'))assert.ok(fs.existsSync('dist'+new URL(image).pathname),image);
            if(url==='/az/'||url==='/en/how-we-work/')console.log('CARD',url,width,(await sharp('dist'+new URL(image).pathname).resize(400).jpeg().toBuffer()).toString('base64'));
          }
          if(issues.length)problems.push([url,width,issues]);
        }
      }
    }));
  }finally{await browser.close();server.close()}
  console.log('LAYOUT',paths.length,JSON.stringify(problems.slice(0,30)));
  assert.equal(problems.length,0);
});