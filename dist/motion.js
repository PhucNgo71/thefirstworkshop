// The system setting is the default. A visitor can override it for this tab.
(() => {
  const system = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'thefirstworkshop-motion';
  const root = document.documentElement;
  const toggle = document.getElementById('motionToggle');
  const preview = document.querySelector('.planLaunch img');
  const source = preview?.getAttribute('src');
  function apply(mode) {
    const on = mode === 'on' || (mode !== 'off' && !system.matches);
    root.dataset.motion = on ? 'on' : 'off';
    toggle?.setAttribute('aria-checked',String(on));
    if (preview) preview.setAttribute('src',source + (on ? '#motion' : ''));
    window.dispatchEvent(new Event('motionchange'));
  }
  function sync() {
    let choice;
    try { choice = sessionStorage.getItem(key); } catch {}
    apply(choice);
  }
  toggle?.addEventListener('click', () => {
    const mode = root.dataset.motion === 'on' ? 'off' : 'on';
    try { sessionStorage.setItem(key,mode); } catch {}
    apply(mode);
  });
  system.addEventListener?.('change',() => {
    try { sessionStorage.removeItem(key); } catch {}
    apply();
  });
  window.addEventListener('pageshow', e => { if (e.persisted) sync(); });
  sync();
})();
