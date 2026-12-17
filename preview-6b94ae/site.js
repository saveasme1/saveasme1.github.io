(() => {
  document.documentElement.classList.add('js-ready');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const mobile = window.matchMedia('(max-width: 680px)');
  const closeMenu = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggle.focus();
      }
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.site-header')) closeMenu();
    });
    mobile.addEventListener('change', closeMenu);
  }
  document.querySelectorAll('[data-year]').forEach(node => { node.textContent = String(new Date().getFullYear()); });
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const running = new Set();
  const ease = 'cubic-bezier(.2,.8,.2,1)';
  function play(node, frames, delay = 0, duration = 640) {
    if (!motion.matches || !node.animate || node.matches(':focus-within')) return;
    const animation = node.animate(frames, {duration, delay, easing: ease, fill: 'backwards'});
    running.add(animation);
    animation.onfinish = animation.oncancel = () => running.delete(animation);
  }
  motion.addEventListener('change', () => {
    if (!motion.matches) running.forEach(animation => animation.cancel());
  });
  if ('IntersectionObserver' in window) {
    // Only animate visible content. Unseen sections stay readable without JS.
    const reveal = new IntersectionObserver(entries => {
      const counts = new Map();
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        const parent = target.parentElement;
        const index = counts.get(parent) || 0;
        counts.set(parent, index + 1);
        const delay = Math.min(index, 4) * 65;
        const visual = target.matches('.hero-project-primary,.case-hero-grid > :last-child,.font-screen-layout figure');
        play(target, [
          {opacity: 0, translate: '0 26px', scale: visual ? .955 : 1},
          {opacity: 1, translate: '0 0', scale: 1}
        ], delay);
        const line = target.querySelector('.eyebrow-line');
        if (line) play(line, [{scale:'0 1'}, {scale:'1 1'}], delay + 100);
        if (target.matches('.work-card,.mb-feature-row')) {
          play(target.lastElementChild, [{opacity:0, translate:'0 18px'}, {opacity:1, translate:'0 0'}], delay + 110);
        }
      }
    });
    document.querySelectorAll([
      '.hero-copy > *','.hero-projects-heading','.hero-project-primary','.hero-project-support',
      '.section-heading','.work-card','.practice-block','.about-profile','.skill-card',
      '.credentials','.career-entry','.contact-row','.case-intro > *',
      '.case-hero > :is(.eyebrow,h1,.case-summary,.case-meta,.gallery-categories)',
      '.case-hero-grid > :last-child','.case-section-title','.process-grid > *',
      '.gallery-group-heading','.product-item','.product-nav','.mb-flow-list li',
      '.mb-feature-row','.mb-detail-promo','.font-system-box','.font-screen-layout figure',
      '.font-feature-grid article'
    ].join(',')).forEach(node => reveal.observe(node));
  }

  // The two overlapping screenshots follow the pointer at different depths.
  const stage = document.querySelector('.hero-primary-stage');
  if (stage) {
    const reset = () => {
      stage.style.removeProperty('--dx');
      stage.style.removeProperty('--dy');
    };
    stage.addEventListener('pointermove', event => {
      if (!motion.matches || !finePointer.matches || event.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      stage.style.setProperty('--dx', ((event.clientX - rect.left) / rect.width - .5) * 20 + 'px');
      stage.style.setProperty('--dy', ((event.clientY - rect.top) / rect.height - .5) * 16 + 'px');
    });
    stage.addEventListener('pointerleave', reset);
    stage.addEventListener('pointercancel', reset);
    motion.addEventListener('change', reset);
  }
  if (!document.body.dataset.page && 'IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-20% 0px -50% 0px' });
    ['work', 'about', 'career', 'contact'].forEach(id => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }
})();
