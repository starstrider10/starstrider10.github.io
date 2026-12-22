(() => {
  const chapters = document.querySelector('#chapters');
  const links = [...chapters.querySelectorAll('nav a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const stories = [...document.querySelectorAll('.story details')];
  const expand = document.querySelector('#expand');
  const position = document.querySelector('#position');
  const line = document.querySelector('.progress');
  const slide = matchMedia('(min-width:1100px) and (min-height:540px) and (prefers-reduced-motion:no-preference)');
  const entrance = document.querySelector('.entrance');
  let active = -1;

  function progress() {
    const extent = document.documentElement.scrollHeight - innerHeight;
    const offset = Math.max(0, scrollY);
    const distance = entrance.offsetHeight - sections[0].offsetHeight;
    if (distance > 0) {
      const shift = -100 * Math.min(1, offset / distance);
      document.body.style.setProperty('--shift', shift + '%');
    }
    const current = offset >= extent - 2 ? 9 : Math.max(0, sections.findLastIndex(
      section => section.getBoundingClientRect().top <= innerHeight * .32));
    if (active !== current) {
      links[active]?.removeAttribute('aria-current');
      links[current].setAttribute('aria-current', 'location');
      active = current;
    }
    const label = innerWidth >= 760 ? links[current].textContent : String(current).padStart(2,'0') + ' / 09';
    if (position.textContent !== label) position.textContent = label;
    line.style.width = Math.min(100, 100 * offset / Math.max(1, extent)) + '%';
  }

  function layout() {
    document.body.classList.toggle('slide', slide.matches);
    progress();
  }
  function update() {
    expand.textContent = stories.every(item => item.open) ? 'Collapse all chapters' : 'Expand all chapters';
    progress();
  }
  expand.onclick = () => {
    const chapter = sections[active];
    const before = chapter.getBoundingClientRect().top;
    const open = !stories.every(item => item.open);
    for (const item of stories) item.open = open;
    if (active) {
      const after = chapter.getBoundingClientRect().top;
      window.scrollBy(0, after - Math.max(before, 80 - chapter.offsetHeight));
    }
    update();
  };
  for (const item of stories) item.addEventListener('toggle', update);
  function jump() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.id === 'contact') {
      chapters.open = true;
      target.querySelector('a').focus();
    } else if (target && target.closest('#reader')) {
      chapters.open = false;
      const section = target.closest('article') || target;
      section.focus({preventScroll:true});
      const header = innerWidth < 1100 ? document.querySelector('.site-header').offsetHeight : 0;
      const top = section.id === 'opening' ? 0 : scrollY + section.getBoundingClientRect().top - header;
      requestAnimationFrame(() => window.scrollTo(0, top));
    }
  }
  document.addEventListener('click', e => {
    if (!chapters.contains(e.target)) chapters.open = false;
    const link = e.target.closest('#chapters nav a,.begin');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, '', link.hash);
    jump();
  });
  document.addEventListener('keydown', e => {
    if (chapters.open && e.key === 'Escape') {
      chapters.open = false;
      chapters.querySelector('summary').focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (slide.matches && e.target === sections[0].querySelector('.begin') && scrollY > 0) window.scrollTo(0, 0);
    if (slide.matches && e.target.closest('#chapter-01 summary:focus-visible') && sections[1].getBoundingClientRect().top > 0) {
      sections[1].scrollIntoView();
    }
    if (e.target.id !== 'content' && !chapters.contains(e.target)) chapters.open = false;
  });
  for (const image of document.querySelectorAll('#reader img')) {
    function omit() {
      const figure = image.closest('figure');
      image.remove();
      if (figure && !figure.querySelector('img')) figure.remove();
      progress();
    }
    image.addEventListener('error', omit, {once:true});
    if (image.complete && !image.naturalWidth) omit();
  }
  document.body.classList.add('ready');
  layout();
  jump();
  addEventListener('resize', layout);
  addEventListener('scroll', progress);
  addEventListener('hashchange', jump);
  slide.addEventListener('change', layout);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('arrive');
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('.blurb,.copy p').forEach(el => observer.observe(el));
  }
})();
