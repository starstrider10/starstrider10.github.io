(() => {
  const reader = document.querySelector('#reader');
  const chapters = document.querySelector('#chapters');
  const links = [...chapters.querySelectorAll('nav a')];
  const sections = [...reader.children];
  const copies = [...reader.querySelectorAll('.copy')];
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const position = document.querySelector('#position');
  const line = document.querySelector('.progress');
  const desktop = matchMedia('(min-width:1100px) and (min-height:540px)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let wide, active = -1;

  function progress() {
    const viewport = wide ? reader : document.scrollingElement;
    const extent = wide ? reader.scrollWidth - reader.clientWidth : viewport.scrollHeight - innerHeight;
    const offset = wide ? reader.scrollLeft : scrollY;
    const end = offset >= extent - 2;
    const threshold = wide ? reader.getBoundingClientRect().left + reader.clientWidth * .35 : innerHeight * .35;
    const current = end ? sections.length - 1 : Math.max(0, sections.findLastIndex(s =>
      s.getBoundingClientRect()[wide ? 'left' : 'top'] <= threshold));
    const label = wide ? links[current].textContent : String(current).padStart(2, '0') + ' / 09';
    if (position.textContent !== label) position.textContent = label;
    if (current !== active) {
      links[active]?.removeAttribute('aria-current');
      links[current].setAttribute('aria-current', 'location');
      active = current;
    }
    line.style.width = Math.min(100, 100 * offset / Math.max(1, extent)) + '%';
    previous.disabled = offset < 2;
    next.disabled = end;
  }

  function layout() {
    const old = wide;
    const at = sections[active];
    wide = desktop.matches;
    document.body.classList.toggle('wide', wide);
    if (wide) {
      // Let native columns handle paragraphs. Reserve inline space for overflow columns.
      const widths = copies.map(el => {
        const last = Array.from(el.lastElementChild.getClientRects()).at(-1);
        return Math.max(0, Math.round(last.right - el.getBoundingClientRect().right));
      });
      copies.forEach((el, i) => el.style.setProperty('--extra', widths[i] + 'px'));
    }
    if (old !== undefined && old !== wide && at) at.scrollIntoView({inline:'start'});
    progress();
  }

  function move(direction) {
    const behavior = reduced.matches ? 'instant' : 'smooth';
    if (!wide) return window.scrollBy({top:direction * Math.max(80, innerHeight - 170), behavior});
    // Advance one photograph or text column at a time.
    const bounds = reader.getBoundingClientRect();
    const stops = [0];
    for (const item of reader.querySelectorAll('article > *')) {
      const box = item.getBoundingClientRect();
      const gap = parseFloat(getComputedStyle(item.parentNode).columnGap);
      const extra = parseFloat(item.style.getPropertyValue('--extra')) || 0;
      for (let x = 0; x <= extra + 1; x += box.width + gap) {
        stops.push(reader.scrollLeft + box.left + x - bounds.left - gap);
      }
    }
    const nextStop = direction > 0
      ? stops.find(x => x > reader.scrollLeft + 2)
      : stops.reverse().find(x => x < reader.scrollLeft - 2);
    reader.scrollTo({left:nextStop ?? (direction > 0 ? reader.scrollWidth : 0), behavior});
  }

  previous.onclick = () => move(-1);
  next.onclick = () => move(1);
  reader.addEventListener('wheel', e => {
    if (!wide || e.ctrlKey || e.shiftKey || !e.cancelable || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
    const delta = e.deltaY * (e.deltaMode === 1 ? 25 : e.deltaMode === 2 ? reader.clientWidth : 1);
    if (delta < 0 ? reader.scrollLeft <= 0 : reader.scrollLeft + reader.clientWidth >= reader.scrollWidth - 1) return;
    e.preventDefault();
    reader.scrollLeft += delta;
  }, {passive:false});
  document.addEventListener('keydown', e => {
    if (chapters.open && e.key === 'Escape') {
      chapters.open = false;
      chapters.querySelector('summary').focus();
      return;
    }
    if (!wide || chapters.open || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey ||
        e.target.closest('header,dialog,button,a,summary')) return;
    const step = {ArrowRight:1, ArrowLeft:-1, PageDown:1, PageUp:-1, ' ':e.shiftKey ? -1 : 1}[e.key];
    if (step) move(step);
    else if (e.key === 'Home' || e.key === 'End') reader.scrollLeft = e.key === 'Home' ? 0 : reader.scrollWidth;
    else return;
    e.preventDefault();
  });

  function jump() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.id === 'contact') {
      chapters.open = true;
      target.querySelector('a').focus();
    } else if (target && reader.contains(target)) {
      chapters.open = false;
      const section = target.closest('article') || target;
      section.focus({preventScroll:true});
      if (wide) reader.scrollLeft += section.getBoundingClientRect().left - reader.getBoundingClientRect().left;
      else {
        const header = document.querySelector('.site-header');
        const top = scrollY + section.getBoundingClientRect().top - (innerWidth < 1100 ? header.offsetHeight : 0);
        requestAnimationFrame(() => window.scrollTo(0, top));
      }
    }
  }
  chapters.addEventListener('click', e => {
    const link = e.target.closest('nav a');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, '', link.hash);
    jump();
  });
  document.addEventListener('click', e => {
    if (!chapters.contains(e.target)) chapters.open = false;
  });
  document.addEventListener('focusin', e => {
    if (e.target.id !== 'content' && !chapters.contains(e.target)) chapters.open = false;
  });
  for (const image of reader.querySelectorAll('img')) {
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
  document.fonts.ready.then(() => {
    layout();
    if (location.hash && wide) jump();
  });
  window.addEventListener('hashchange', jump);
  window.addEventListener('resize', layout);
  window.addEventListener('scroll', progress);
  reader.addEventListener('scroll', progress);
})();
