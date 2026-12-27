(() => {
  const header = document.querySelector('.qct-glass-navbar');
  const shell = header?.querySelector('.site-header__inner');
  const indicator = shell?.querySelector('[data-glass-indicator]');
  if (!header || !shell || !indicator) return;
  const desktop = matchMedia('(min-width:1000px)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const menu = header.querySelector('.primary-menu');
  const entries = menu ? [...menu.querySelectorAll(':scope > li > a, :scope > li > button')] : [];
  const defaultEntry = entries.find(el => el.getAttribute('aria-current') === 'page') ||
    entries.find(el => el.parentElement.classList.contains('is-current'));
  let activeEntry = null;
  function mark(el) {
    activeEntry = el || null;
    if (!desktop.matches || !el) { indicator.classList.remove('is-visible'); return; }
    const a = el.getBoundingClientRect(), b = shell.getBoundingClientRect();
    indicator.style.setProperty('--nav-x', `${a.left-b.left}px`);
    indicator.style.setProperty('--nav-y', `${a.top-b.top}px`);
    indicator.style.setProperty('--nav-w', `${a.width}px`);
    indicator.style.setProperty('--nav-h', `${a.height}px`);
    indicator.classList.add('is-visible');
  }
  entries.forEach(el => {
    el.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') mark(el); });
    el.addEventListener('focus', () => mark(el));
  });
  menu?.addEventListener('pointerleave', () => mark(entries.find(el => el.getAttribute('aria-expanded') === 'true') || defaultEntry));
  menu?.addEventListener('focusout', event => { if (!menu.contains(event.relatedTarget)) mark(defaultEntry); });
  const refreshMark = () => mark(activeEntry || defaultEntry);
  const observer = new ResizeObserver(refreshMark);
  observer.observe(shell);
  desktop.addEventListener('change', refreshMark);
  document.fonts?.ready.then(refreshMark);
  header.classList.add('qct-glass-ready');
  refreshMark();

  let lastY = window.scrollY, scrollFrame = 0;
  window.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      const y = window.scrollY, delta = y-lastY;
      if (y <= 80) { header.classList.remove('qct-glass-compact'); lastY = y; }
      else if (Math.abs(delta) >= 12) {
        if (!header.classList.contains('qct-glass-open') && !document.body.classList.contains('qctm-lock'))
          header.classList.toggle('qct-glass-compact', delta > 0);
        lastY = y;
      }
    });
  }, {passive:true});

  let pointer = null, frame = 0;
  shell.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || reduced.matches || !desktop.matches) return;
    pointer = { x:event.clientX, y:event.clientY };
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!pointer) return;
      const r = shell.getBoundingClientRect();
      shell.style.setProperty('--glass-x', `${(pointer.x-r.left)/r.width*100}%`);
      shell.style.setProperty('--glass-y', `${(pointer.y-r.top)/r.height*100}%`);
      shell.style.setProperty('--glass-light','0.75');
    });
  },{passive:true});
  shell.addEventListener('pointerleave', () => { pointer=null; shell.style.setProperty('--glass-light','0'); });

  // Art only loads when a visitor explores the menu. Two decoded layers crossfade without layout shifts.
  for (const panel of header.querySelectorAll('.qct-mega-flyout')) {
    const art = panel.querySelector('[data-glass-art]');
    const images = art ? [...art.querySelectorAll('img')] : [];
    const caption = art?.querySelector('figcaption');
    const links = [...panel.querySelectorAll('[data-nav-art]')];
    if (images.length !== 2 || !caption || !links.length) continue;
    let selected = -1, sequence = 0, wanted = '';
    const show = link => {
      const src = link.dataset.navArt;
      if (!desktop.matches || !src || wanted === src) return;
      wanted = src;
      const request = ++sequence;
      const next = selected === 0 ? 1 : 0;
      const image = images[next];
      const label = link.querySelector('strong')?.textContent || link.textContent.trim();
      image.src = src;
      image.decode().then(() => {
        if (sequence !== request) return;
        images.forEach((node, i) => node.classList.toggle('is-active', i===next));
        caption.textContent = label;
        selected = next;
      }).catch(() => { if (sequence === request) wanted = ''; });
    };
    const loadOnOpen = new MutationObserver(() => {
      if (panel.getAttribute('aria-hidden') === 'false' && !wanted) show(links[0]);
    });
    loadOnOpen.observe(panel,{attributes:true,attributeFilter:['aria-hidden']});
    links.forEach(link => {
      link.addEventListener('pointerenter',event=>{if(event.pointerType !== 'touch') show(link);});
      link.addEventListener('focus',()=>show(link));
    });
  }
})();
