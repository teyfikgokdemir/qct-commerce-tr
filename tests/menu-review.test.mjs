import {test} from 'node:test';
import {chromium} from 'playwright';
test('review',async()=>{
 const browser=await chromium.launch();
 try{
 for(const width of [1536,390]){
 const page=await browser.newPage({viewport:{width,height:920},deviceScaleFactor:width===390?.85:.55,reducedMotion:'reduce'});
 for(const [path,sel] of [['/','.qct-edge'],['/e-ticaret/','.qct-svc-grid'],['/e-ticaret/','.qct-svc-hero'],['/en/manufacturers/','.qct-segment-hero'],['/az/ixracatcilar/','.az-page-hero']]){
 await page.goto('https://e978a62e.qct-commerce-tr.pages.dev'+path);
 await page.evaluate(()=>document.fonts.ready);
 console.log('REVIEW',width,sel,(await page.locator(sel).first().screenshot({type:'jpeg',quality:73,timeout:6000})).toString('base64'))
 }
 }
 }finally{await browser.close()}
});