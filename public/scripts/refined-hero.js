(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('[data-refined-visual]').forEach(root=>{
  const scenes=Array.from(root.querySelectorAll('[data-refined-scene]'));
  const buttons=Array.from(root.querySelectorAll('[data-refined-chapter]'));
  let current=0;
  const select=i=>{
   if(i===current||!scenes[i])return;
   current=i;
   scenes.forEach((scene,index)=>scene.classList.toggle('is-active',index===i));
   buttons.forEach((button,index)=>button.setAttribute('aria-pressed',String(index===i)));
  };
  buttons.forEach((button,index)=>button.addEventListener('click',()=>select(index)));
  // No scroll interception, no automatic navigation. The hero stays in the original layout.
  if(motion.matches)root.dataset.reducedMotion='true';
 });
})();
