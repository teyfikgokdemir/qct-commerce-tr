import sharp from 'sharp';
import fs from 'node:fs';
const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="QCT Commerce">
  <title>QCT Commerce</title>
  <defs>
    <linearGradient id="qBurgundy" x1="20%" y1="0%" x2="76%" y2="100%">
      <stop offset="0%" stop-color="#EF526B"/><stop offset="29%" stop-color="#D52F4C"/>
      <stop offset="66%" stop-color="#B5203B"/><stop offset="100%" stop-color="#8E132C"/>
    </linearGradient>
    <linearGradient id="qSlash" x1="12%" y1="2%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#91102C"/><stop offset="48%" stop-color="#C32843"/><stop offset="100%" stop-color="#F05A70"/>
    </linearGradient>
  </defs>
  <path fill="url(#qBurgundy)" fill-rule="evenodd" d="M32 3 A29 29 0 1 1 32 61 A29 29 0 1 1 32 3 Z M32 15 A17 17 0 1 0 32 49 A17 17 0 1 0 32 15 Z"/>
  <path fill="url(#qSlash)" d="M25 17 L37 15 L64 58 L48 58 Z"/>
</svg>
`);
for(const n of [32,180,192,512]){
const app=n>32;
const src=sharp(svg,{density:1152}).resize(app?Math.round(n*.78):n);
const icon=app?sharp({create:{width:n,height:n,channels:4,background:'#f7f3ed'}}).composite([{input:await src.png().toBuffer()}]):src;
const png=await icon.png({palette:true,colours:96}).toBuffer();
console.log('ICON',n,png.toString('base64'));
if(!app){
console.log('ICON','webp',(await sharp(png).webp({lossless:true}).toBuffer()).toString('base64'));
const h=Buffer.from('00000100010020200000010020000000000016000000','hex');h.writeUInt32LE(png.length,14);console.log('ICON','ico',Buffer.concat([h,png]).toString('base64'))
}}
for(const dir of ['src','tests','scripts','public'])for(const f of fs.readdirSync(dir,{recursive:true}).filter(x=>/\.(astro|mjs|html|ts|js)$/.test(x)&&!x.includes('render-icons'))){
const s=fs.readFileSync(dir+'/'+f,'utf8');if(/favicon|qct-commerce-apple-180|qct-commerce-192/.test(s))console.log('REFICON',dir+'/'+f,s.match(/.{0,35}(?:favicon|qct-commerce-apple-180|qct-commerce-192).{0,55}/g)?.join(' ').slice(0,400))
}