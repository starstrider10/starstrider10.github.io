(() => {
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('#site-nav');
  const toggle = document.querySelector('#menu-toggle');
  const menu = document.querySelector('#site-menu');
  const close = document.querySelector('#menu-close');
  const rail = matchMedia('(min-width: 1100px)');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  // ponytail: move one navigation tree between the rail and the native dialog.
  if (typeof menu.showModal === 'function') {
    const groups = [...nav.querySelectorAll('details')];
    function arrange() {
      if (menu.open) menu.close();
      const focused = nav.contains(document.activeElement) || document.activeElement === toggle;
      (rail.matches ? header : menu).append(nav);
      toggle.hidden = rail.matches;
      groups.forEach(group => { group.open = rail.matches; });
      if (focused) (rail.matches ? header.querySelector('.brand') : toggle).focus();
    }
    arrange();
    rail.addEventListener('change', arrange);

    toggle.addEventListener('click', () => {
      document.querySelector('.cinema')?.remove();
      menu.showModal();
      toggle.setAttribute('aria-expanded', 'true');
      close.focus();
      menu.dispatchEvent(new Event('site-menu-change'));
    });
    close.addEventListener('click', () => menu.close());
    menu.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const stops = [...menu.querySelectorAll('button, a[href], summary')].filter(node => node.getClientRects().length);
      const edge = event.shiftKey ? stops[0] : stops.at(-1);
      if (document.activeElement !== edge) return;
      event.preventDefault();
      (event.shiftKey ? stops.at(-1) : stops[0]).focus();
    });
    menu.addEventListener('close', () => {
      toggle.setAttribute('aria-expanded', 'false');
      if (!rail.matches) toggle.focus({preventScroll:true});
      menu.dispatchEvent(new Event('site-menu-change'));
    });

    nav.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!menu.open || !link || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const url = new URL(link.href);
      menu.close();
      if (url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
      const destination = document.getElementById(url.hash.slice(1));
      if (destination) {
        // Let the browser keep its normal fragment history.
        requestAnimationFrame(() => {
          destination.setAttribute('tabindex', '-1');
          destination.focus({preventScroll:true});
        });
      }
    });
  }

  // ponytail: start from readable opacity. Never hide text while waiting on JS or scroll.
  const chapters = [...document.querySelectorAll('[data-journey-text]')];
  if (!chapters.length || motion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (!motion.matches && !target.matches(':focus-within') &&
          target.closest('article').id !== location.hash.slice(1)) {
        target.classList.add('journey-reveal');
      }
    }
  });
  for (const chapter of chapters) {
    if (chapter.getBoundingClientRect().top >= innerHeight) observer.observe(chapter);
  }
})();
