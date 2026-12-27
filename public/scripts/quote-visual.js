(()=>{
 const root=document.querySelector('[data-qct-v2],[data-qct-az]');
 const form=root?.querySelector('[data-price-form],[data-az-price-form]'),visual=root?.querySelector('[data-quote-visual]');
 if(!form||!visual||visual.dataset.ready)return;
 visual.dataset.ready='true';
 const images=Array.from(visual.querySelectorAll('[data-quote-kind]'));
 const service=form.querySelector('[data-service],[data-az-service]');
 const serviceKind=value=>value==='ecommerce'||value==='products'?'commerce':value==='marketplace'||value==='migration'?'marketplace':value==='premium-infrastructure'?'edge':['visibility','audit'].includes(value)?'search':'web';
 let current='web';
 function show(kind){
  if(kind===current)return;
  current=kind;
  images.forEach(img=>img.classList.toggle('is-active',img.dataset.quoteKind===kind));
 }
 if(service?.value)show(serviceKind(service.value));
 form.addEventListener('change',({target:t})=>{
  if(t.matches('[data-service],[data-az-service]'))show(serviceKind(t.value));
  else if(t.matches('[data-products],[data-az-products]')&&t.value&&t.value!=='0')show('commerce');
  else if(t.matches('[data-addon],[data-az-addon]')){
   if(!t.checked){show(serviceKind(service?.value));return}
   const label=t.closest('label')?.querySelector('span')?.textContent||'';
   show(/SEO|Search|GA4|GEO|Hız|Sürət/i.test(label)?'search':/Merchant/i.test(label)?'marketplace':'web');
  }
 });
})();
