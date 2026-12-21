// Only use dates supplied by the article itself. Navigation changes and deploys
// should not refresh the dates of pages whose content has not changed.
import fs from 'node:fs';
import path from 'node:path';
const siteMap = 'dist/sitemap-0.xml';
function articleDate(entry, url) {
  if(entry.includes('<lastmod>'))return entry;
  const file=path.join('dist',new URL(url).pathname,'index.html');
  if(!fs.existsSync(file))return entry;
  const html=fs.readFileSync(file,'utf8');
  for(const match of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)){
    const data=JSON.parse(match[1]);
    const article=[data].flat().flatMap(x=>x['@graph']??x).find(x=>x['@type']==='Article');
    const value=article?.dateModified || article?.datePublished;
    if(!value || !/^\d{4}-\d{2}-\d{2}/.test(value) || !Number.isFinite(Date.parse(value)) || Date.parse(value)>Date.now())continue;
    const day=value.slice(0,10);
    return entry.replace('</loc>','</loc><lastmod>'+day+'</lastmod>');
  }
  return entry;
}
const xml=fs.readFileSync(siteMap,'utf8').replace(/<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g,articleDate);
fs.writeFileSync(siteMap,xml);
console.log('Dated sitemap entries',xml.split('<lastmod>').length-1);
