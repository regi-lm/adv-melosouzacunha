export function initNavigation() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const panel = document.getElementById('mobile-menu');
  const main = document.querySelector('main');
  const footer = document.querySelector('footer');
  const floating = document.querySelector('.float-contact');
  const desktop = window.matchMedia('(min-width:901px)');
  let open = false;
  let previousOverflow = '';
  const focusables = () => [toggle, ...panel.querySelectorAll('a')];
  function setOpen(value, restoreFocus = true) {
    if (value === open) return;
    open = value;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    toggle.innerHTML = open ? 'Fechar <span aria-hidden="true">−</span>' : 'Menu <span aria-hidden="true">＋</span>';
    panel.hidden = !open;
    [main,footer].forEach(el => { el.inert = open; });
    floating.inert = open || floating.classList.contains('is-hidden');
    if (open) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      if (window.gsap && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
        gsap.fromTo(panel, {clipPath:'inset(0 0 100% 0)'}, {clipPath:'inset(0 0 0% 0)',duration:.5,ease:'power3.out',clearProps:'clipPath'});
        gsap.fromTo(panel.querySelectorAll('nav a'), {x:25,opacity:0}, {x:0,opacity:1,duration:.4,stagger:.06,delay:.12,clearProps:'all'});
      }
      panel.querySelector('a').focus();
    } else {
      document.body.style.overflow = previousOverflow;
      if (restoreFocus) toggle.focus();
    }
  }
  toggle.addEventListener('click', () => setOpen(!open));
  panel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false,false)));
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') setOpen(false);
    if (event.key === 'Tab') {
      const list = focusables();
      if (event.shiftKey && document.activeElement === list[0]) { event.preventDefault(); list.at(-1).focus(); }
      else if (!event.shiftKey && document.activeElement === list.at(-1)) { event.preventDefault(); list[0].focus(); }
    }
  });
  desktop.addEventListener('change', () => { if (desktop.matches) setOpen(false,false); });
  const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', syncHeader, {passive:true});
  syncHeader();
  document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
      history.pushState(null,'',link.getAttribute('href'));
      target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
    }
  }));
  if ('IntersectionObserver' in window) {
    const visible = new Set();
    new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
      floating.classList.toggle('is-hidden', visible.size > 0);
      floating.inert = visible.size > 0 || open;
    }, {threshold:0}).observe(document.getElementById('contato'));
    // Hide over the footer independently, retaining the shared visibility set.
    new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
      floating.classList.toggle('is-hidden', visible.size > 0);
      floating.inert = visible.size > 0 || open;
    }).observe(footer);
  }
}
