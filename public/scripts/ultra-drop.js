(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const root=document.querySelector('[data-qct-v2],[data-qct-az]');if(!root)return;
 const form=root.querySelector('[data-price-form],[data-az-price-form]');if(!form||root.dataset.ultraDropReady)return;root.dataset.ultraDropReady='true';const assets=new Map();for(const k of ['web','commerce','marketplace','search','edge']){const image=new Image();image.alt='';image.src='/images/ultra3d/drop-'+k+'.webp';assets.set(k,{image,ready:typeof image.decode==='function'?image.decode().catch(()=>{}):Promise.resolve()})}let sequence=0;
 const touch=matchMedia('(hover: none)').matches||navigator.maxTouchPoints>0;
 const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 async function settlePicker(){
  // iOS closes its native picker before the overlay starts moving.
  if(touch)await new Promise(resolve=>setTimeout(resolve,240));
  await nextFrame();await nextFrame();
 }
 async function show(label,kind){
  if(!label||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const ticket=++sequence,asset=assets.get(kind);
  await asset.ready;
  await settlePicker();
  if(ticket!==sequence)return;
  let layer=document.querySelector('.qct-u-drop-layer');
  if(!layer){layer=document.createElement('div');layer.className='qct-u-drop-layer';layer.setAttribute('aria-hidden','true');document.body.append(layer)}
  const item=document.createElement('div');item.className='qct-u-drop-piece';
  item.style.setProperty('--fall-distance',Math.ceil((window.visualViewport?.height||window.innerHeight)+140)+'px');
  const caption=document.createElement('span');caption.textContent=label;item.append(asset.image,caption);
  layer.replaceChildren(item);
  const clear=()=>{item.remove();if(!layer.children.length)layer.remove()};
  item.addEventListener('animationend',e=>{if(e.animationName==='qctUltraFall')clear()},{once:true});setTimeout(clear,3700);
 }
 form.addEventListener('change',event=>{const t=event.target;if(t.matches('[data-service],[data-az-service]')){const k=t.value;show(t.selectedOptions[0]?.textContent,k==='ecommerce'?'commerce':k==='marketplace'||k==='migration'?'marketplace':k==='premium-infrastructure'?'edge':['visibility','audit'].includes(k)?'search':'web')}else if(t.matches('[data-products],[data-az-products]')&&t.value&&t.value!=='0'){show(t.selectedOptions[0]?.textContent,'commerce')}else if(t.matches('[data-addon],[data-az-addon]')&&t.checked){const label=t.closest('label')?.querySelector('span')?.childNodes[0]?.textContent?.trim();show(label,/SEO|Search|GA4|GEO|Hız|Sürət/i.test(label)?'search':/Merchant/i.test(label)?'marketplace':'web')}});
})();
