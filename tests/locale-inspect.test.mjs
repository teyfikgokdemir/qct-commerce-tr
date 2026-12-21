import fs from 'node:fs'
for(const dir of ['src','tests','scripts','public/styles'])for(const f of fs.readdirSync(dir,{recursive:true}).filter(x=>/\.(astro|mjs|css|ts|js)$/.test(x)&&!x.includes('locale-inspect'))){
const s=fs.readFileSync(dir+'/'+f,'utf8');let m=s.match(/ti-foot|Questions buyers|Focused implementation|commercial reality|simplify product discovery|qct-segment-heading|PERFORMANCE|qct-desktop-languages|og-commerce-1200|current-state audit|home-benefits|Digital system layer|Aramada görünürlük|Şeffaf fiyatlandırma|qct-process|qct-step|commercial journey/gi);if(m||/Location|Market|Process|Method|Home|Pricing|Journey|Programmatic/.test(f))console.log('LOC',dir+'/'+f,[...new Set(m)].join(','))
}
for(let f of ['index.html','en/index.html','az/index.html','en/how-we-work/index.html','en/web-design/index.html','fiyatlar/index.html']){
let s=fs.readFileSync('dist/'+f,'utf8');console.log('CLASSES',f,[...new Set([...s.matchAll(/class="([^"]+)"/g)].map(x=>x[1].split(' ')[0]).filter(c=>/benefit|price|faq|step|pillar|foot$|proof|trust|process|plan|value|route|point|advantage/.test(c)))].join(' '));
if(f.includes('index')&&f.length<16)for(let m of s.matchAll(/"@type":"Question","name":"([^"]+)"/g))if(!s.slice(s.indexOf('<main')).replace(/<[^>]*>/g,'').includes(m[1]))console.log('FAQCHECK',f,m[1])
}