(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const header = $('.site-header');
  const toggle = $('.menu-toggle');
  const nav = $('.nav-links');
  const progress = $('.scroll-progress');
  $('#year').textContent = new Date().getFullYear();

  // Configure the contact action without exposing secrets.
  const email = window.AZANE_CONFIG?.contactEmail?.trim();
  const emailCta = $('#email-cta');
  if (email && emailCta) emailCta.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Project enquiry — Azane Agency')}`;
  else if (emailCta) emailCta.addEventListener('click', (event) => {
    event.preventDefault();
    alert('Before publishing, add your business email in config.js (contactEmail).');
  });

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  $$('.nav-links a').forEach(link => link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); document.body.classList.remove('menu-open');
  }));

  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    header.classList.toggle('scrolled', scrollY > 24);
  };
  addEventListener('scroll', updateScroll, { passive: true }); updateScroll();

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  $$('.reveal').forEach(el => {
    const delay = Number(el.dataset.delay || 0);
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);
    revealObserver.observe(el);
  });

  // Subtle pointer parallax, disabled for touch and reduced-motion users.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const hero = $('.hero');
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      $('.hero-visual').style.setProperty('--mx', `${x * 9}px`);
      $('.hero-visual').style.setProperty('--my', `${y * 9}px`);
    });
    hero.addEventListener('pointerleave', () => {
      $('.hero-visual').style.setProperty('--mx', '0px'); $('.hero-visual').style.setProperty('--my', '0px');
    });
  }

  // Smooth anchor navigation with a brief page-transition veil.
  $$('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
    const target = $(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    const veil = $('.page-transition');
    veil.classList.add('active');
    setTimeout(() => {
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      setTimeout(() => veil.classList.remove('active'), 260);
    }, 120);
  }));
})();
