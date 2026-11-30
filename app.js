/* Minimalist Liquid Glass Loading Transition + Segmented Menu Filter + Tier 1 Scroll Reveals */
(function () {
  // 1. Liquid Glass Loading Screen & Page-to-Page Transition ("the nook. / cakery and cafe")
  function initLiquidGlassLoader() {
    const loader = document.querySelector('[data-nook-loader]');
    if (!loader) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isQa = new URLSearchParams(window.location.search).has('qa');
    if (prefersReduced || isQa) {
      loader.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
      return;
    }

    const alreadyVisited = sessionStorage.getItem('nook_visited') === '1';
    const holdDuration = alreadyVisited ? 720 : 1520;

    let finished = false;
    function dismissLoader() {
      if (finished) return;
      finished = true;
      sessionStorage.setItem('nook_visited', '1');
      loader.classList.remove('is-leaving');
      loader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      setTimeout(() => {
        if (!loader.classList.contains('is-leaving')) {
          loader.classList.add('is-hidden');
        }
      }, 840);
    }

    // Allow subtle tap-anywhere dismissal if user clicks early
    loader.addEventListener('click', dismissLoader);

    document.body.classList.add('is-loading');
    setTimeout(dismissLoader, holdDuration);

    // Ensure browser back/forward cache never leaves overlay stuck
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        loader.classList.remove('is-leaving');
        loader.classList.add('is-done', 'is-hidden');
        document.body.classList.remove('is-loading');
      }
    });

    // Smooth Liquid Glass transition when navigating between internal pages
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      if (link.target && link.target !== '_self') return;

      const rawHref = link.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('tel:') || rawHref.startsWith('mailto:') || rawHref.startsWith('http')) {
        return;
      }

      const targetUrl = new URL(link.href, window.location.href);
      if (targetUrl.origin !== window.location.origin) return;
      if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) return;

      event.preventDefault();
      loader.classList.remove('is-hidden', 'is-done');
      // Force reflow before fading liquid glass back in
      void loader.offsetWidth;
      loader.classList.add('is-leaving');
      setTimeout(() => {
        window.location.href = targetUrl.href;
      }, 240);
    });
  }

  // 2. Apple-Style Segmented Menu Category Filter (menu.html)
  function initMenuFilter() {
    const bar = document.querySelector('[data-menu-filter]');
    if (!bar) return;
    const buttons = Array.from(bar.querySelectorAll('[data-filter-target]'));
    const blocks = Array.from(document.querySelectorAll('[data-menu-section]'));

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-filter-target');
        buttons.forEach(b => b.setAttribute('aria-selected', String(b === btn)));
        blocks.forEach(block => {
          const cat = block.getAttribute('data-menu-section');
          block.hidden = !(target === 'all' || cat === target);
        });
      });
    });
  }

  // 3. Tier 1 IntersectionObserver Reveal (respects prefers-reduced-motion)
  function initReveals() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = document.querySelectorAll('.reveal');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      return;
    }
    els.forEach(el => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.95) {
        el.classList.add('is-pending');
      }
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 180px 0px' });

    els.forEach(el => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLiquidGlassLoader();
    initMenuFilter();
    initReveals();
  });
})();
