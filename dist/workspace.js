(() => {
  const details = document.getElementById('productDetail');
  const buy = details.querySelector('.detail-buy');
  const enabled = () => document.documentElement.dataset.motion === 'on';
  document.getElementById('jumpOptions').addEventListener('click', () => {
    buy.focus({preventScroll:true});
    buy.scrollIntoView({block:'start',behavior:enabled()?'smooth':'instant'});
  });

  // Cancel a previous animation if another filter, product or option is chosen.
  const running = new Map();
  function animate(el, frames, duration, delay=0) {
    if (!enabled() || !el?.animate || document.hidden) return;
    running.get(el)?.cancel();
    const animation = el.animate(frames, {
      duration, delay, fill:'backwards', easing:'cubic-bezier(.2,.75,.25,1)'
    });
    running.set(el, animation);
    animation.onfinish = animation.oncancel = () => {
      if (running.get(el) === animation) running.delete(el);
    };
  }
  window.addEventListener('motionchange', () => {
    if (!enabled()) {
      for (const animation of running.values()) animation.cancel();
      running.clear();
    }
  });

  const rise = [{opacity:.35,translate:'0 14px'},{opacity:1,translate:'0 0'}];
  const settle = [{opacity:.35,scale:.985},{opacity:1,scale:1}];
  const grid = document.getElementById('productGrid');
  const gallery = document.getElementById('detailGallery');
  if ('IntersectionObserver' in window) {
    // Keep offscreen images lazy. Never hide content while waiting for a callback.
    function entrances(container, selector, root=null, dynamic=false) {
      const seen = new WeakSet();
      let swapped = false;
      const observer = new IntersectionObserver(entries => {
        let slot = 0;
        for (const {target,isIntersecting} of entries) {
          if (!isIntersecting || !target.isConnected) continue;
          observer.unobserve(target);
          if (seen.has(target) || (root && !root.classList.contains('open'))) continue;
          seen.add(target);
          const delay = Math.min(slot++,3)*42;
          if (swapped) animate(target,settle,290,delay);
          else animate(target,rise,410,delay);
        }
        if (slot) swapped = false;
      },{root,rootMargin:'0px 0px 32px'});
      const refresh = () => {
        observer.disconnect();
        if (root && !root.classList.contains('open')) return;
        for (const node of container.querySelectorAll(selector)) {
          if (!seen.has(node)) observer.observe(node);
        }
      };
      if (dynamic) new MutationObserver(() => {
        swapped = container === grid;
        refresh();
      }).observe(container,{childList:true});
      if (root) new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['aria-hidden']});
      refresh();
    }
    entrances(grid,'.product-card',null,true);
    entrances(gallery,'.detail-image:not(:first-child)',details,true);
    entrances(document.querySelector('main'),'.configurator-header, .configurator-card, .arm-configurator header, .material-copy, .spacesHeader, .spaceBoard, .faq-section h2, .story h2, .service-grid > *');
  }

  const resizeDetails = CSS.supports('interpolate-size:allow-keywords') && CSS.supports('selector(details::details-content)');
  if (!resizeDetails) document.addEventListener('toggle', e => {
    if (e.target.tagName !== 'DETAILS' || !e.target.open) return;
    for (const child of e.target.children) if (child.tagName !== 'SUMMARY') animate(child,rise,230);
  },true);
  // Fade in the new image only once the browser has loaded it.
  document.addEventListener('load', e => {
    if (e.target.matches?.('#configuratorImage,#armImage,#experienceImage')) animate(e.target,settle,320);
  },true);
  const count = document.getElementById('cartCount');
  let previous = count.textContent;
  new MutationObserver(() => {
    if (previous === count.textContent) return;
    previous = count.textContent;
    animate(count,[{scale:1},{scale:1.2},{scale:1}],300);
  }).observe(count,{childList:true,characterData:true,subtree:true});
  // Leave the bottom corner free while controls or answers occupy it.
  if ('IntersectionObserver' in window) {
    const regions = () => document.querySelectorAll('.product-card .product-meta,.collection-toolbar,.planFeature,.faq-list,.spaceGuide,.configurator-action,.arm-configurator,.spaceNav');
    let observer;
    const positionContacts = () => {
      observer?.disconnect();
      const covered = new Set();
      const inset = Math.max(0,window.innerHeight-174);
      observer = new IntersectionObserver(entries => {
        for (const {target,isIntersecting} of entries) {
          if (isIntersecting) covered.add(target);
          else covered.delete(target);
        }
        document.body.classList.toggle('filtering',covered.size>0);
      },{rootMargin:'-'+inset+'px 0px 0px'});
      regions().forEach(node => observer.observe(node));
    };
    positionContacts();
    new MutationObserver(positionContacts).observe(document.querySelector('#productGrid'),{childList:true});
    window.addEventListener('resize',positionContacts);
  }
})();
