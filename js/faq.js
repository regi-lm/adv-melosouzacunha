export function initFAQ() {
  document.querySelectorAll('.faq-item button').forEach(button => {
    const answer = document.getElementById(button.getAttribute('aria-controls'));
    const icon = button.querySelector('.faq-icon');
    button.setAttribute('aria-expanded','false');
    answer.hidden = true;
    icon.textContent = '+';
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded',String(open));
      answer.hidden = !open;
      icon.textContent = open ? '−' : '+';
      if (open && window.gsap && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
        gsap.fromTo(answer, {opacity:0,y:-5}, {opacity:1,y:0,duration:.25,clearProps:'all'});
      }
      window.ScrollTrigger?.refresh();
    });
  });
}
