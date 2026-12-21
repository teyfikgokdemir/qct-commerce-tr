import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('dist');
const logo = await sharp('public/images/qct-commerce-primary-dark-cherry-v1.webp').resize(200).png().toBuffer();
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const jobs = fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.html'));
const cards=new Set();
async function render(file){
  const html=fs.readFileSync(path.join(root,file),'utf8');
  const url=html.match(/property="og:image" content="([^"]+)"/)?.[1];
  if(!url)return;
  const target=new URL(url).pathname;
  if(!target.startsWith('/social/'))return;
  if(cards.has(target))throw Error('Duplicate social image '+target);
  cards.add(target);
  const output=path.join(root,target);
  if(!output.startsWith(root+path.sep))throw Error('Invalid path');
  fs.mkdirSync(path.dirname(output),{recursive:true});
  const title=html.match(/<title[^>]*>([^<]+)<\/title>/)?.[1]?.replace(/\s*[|–—-]\s*QCT Commerce.*$/i,'').replace(/&#0?39;|&apos;/g,'’').replace(/&amp;/g,'&').replace(/&quot;/g,'”').trim();
  if(!title)throw Error(file);
  const lang=html.match(/<html[^>]*lang="([a-z]+)/)?.[1]?.toUpperCase() || 'TR';
  const art=Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#101b2c"/><stop offset="1" stop-color="#120e19"/></linearGradient>
    <linearGradient id="wine" x2="0" y2="1"><stop stop-color="#ef5064"/><stop offset="1" stop-color="#921433"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <circle cx="1215" cy="280" r="246" fill="none" stroke="url(#wine)" stroke-width="82"/>
    <circle cx="1215" cy="280" r="321" fill="none" stroke="#fca5ac" opacity=".45"/>
    <path d="M70 505H845" stroke="#ffffff" opacity=".24"/>
    <path d="M70 505H177" stroke="#ff8499" stroke-width="4"/>
    <text x="70" y="564" font-family="sans-serif" font-size="25" fill="#f6e8eb" letter-spacing="3">qctcommerce.com   /   ${lang}</text>
  </svg>`);
  const heading=await sharp({text:{text:'<span foreground="#ffffff">'+esc(title)+'</span>',font:'DejaVu Sans Bold 65',width:820,rgba:true,wrap:'word-char'}}).resize({width:820,height:290,fit:'inside',withoutEnlargement:true}).png().toBuffer({resolveWithObject:true});
  await sharp(art).composite([{input:logo,left:65,top:34},{input:heading.data,left:70,top:Math.round(316-heading.info.height/2)}]).jpeg({quality:86}).toFile(output);
}
await Promise.all(Array.from({length:4},async()=>{while(jobs.length)await render(jobs.pop())}));
console.log('Rendered',cards.size,'localized share images');
