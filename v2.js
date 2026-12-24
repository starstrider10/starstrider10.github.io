const work = document.querySelector('#work');
const viewer = document.querySelector('#viewer');
const siteMenu = document.querySelector('#site-menu');
const picture = document.querySelector('#picture');
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
const expand = document.querySelector('#expand');
const isArchive = index => selection[index][4] === 'archive';
const unlistedProjects = new Set(['wiux-panel', 'women-in-ux', 'figma-event']);
const hiddenProjects = new Set(['nicole', 'spring-portraits', 'ru8j9k']);
const sharedProjectPage = document.querySelector('[data-shared-project]')?.dataset.sharedProject;
const legacyPortraits = new Map([["jimmy", "graduation"], ["christie", "cherry-blossoms"], ["isabella", "changing-seasons"], ["caleb", "coffee"], ["kaua", "frolicking"]]);
const bySlug = slug => selection.findIndex(entry => entry[3] === slug);
let archiveItems = [], openerButton;
let active, frame;
function photo(index, position, large = false) {
  const [,,frames] = selection[index];
  const [id,w,h,description] = frames[position];
  const img = new Image();
  img.alt = description;
  img.width = w;
  img.height = h;
  if (!large) img.loading = 'lazy';
  if (/^https:|^assets\//.test(id)) {
    if (!large && id.startsWith('https:')) {
      img.srcset = [480,960].map(width => id.replace(/w_\d+/, 'w_'+width)+' '+width+'w').join(', ');
      img.sizes = '(max-width:760px) 46vw, 31vw';
    }
    img.src = id;
    if (id.endsWith('-1440.webp')) {
      img.sizes = large ? '100vw' : '(max-width:760px) 85vw, 32vw';
      img.srcset = [480,960,1440].map(width => id.replace('1440.webp',width+'.webp')+' '+width+'w').join(', ');
    }
  }
  else {
    const widths = [...new Set([480,960,1440,2000].map(x => Math.min(x,w)))];
    img.sizes = large ? '100vw' : '(max-width:760px) 92vw, 31vw';
    img.srcset = widths.map(width => 'assets/photos/'+id+'-'+width+'.webp '+width+'w').join(', ');
    img.src = 'assets/photos/'+id+'-480.webp';
  }
  img.onerror = () => {
    if (img.srcset) img.removeAttribute('srcset');
    else img.classList.add('missing');
  };
  return img;
}
const closeButton = document.querySelector('#close');
const count = document.querySelector('#count');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let tiles, origin;
function spread(nodes, point, intro = false) {
  if (reduced.matches) return;
  const boxes = nodes.map(n => n.getBoundingClientRect());
  const reel = intro ? document.createElement('div') : null;
  if (reel) {
    reel.className = 'cinema';
    reel.setAttribute('aria-hidden','true');
    const video = document.createElement('video');
    video.muted = video.playsInline = true;
    video.src = matchMedia('(orientation: portrait)').matches
      ? 'assets/photos/mobile.mp4' : 'assets/photos/vantage-sunset.mp4';
    reel.append(video);
    cinema.forEach((id,i) => {
      const image = new Image();
      image.alt = '';
      image.src = 'assets/photos/'+id+'-480.webp';
      image.style.setProperty('--tilt', [0,-5,4,-3,2][i]+'deg');
      image.style.animationDelay = (550+i*300)+'ms';
      reel.append(image);
    });
    document.body.append(reel);
    video.play().catch(() => video.remove());
  }
  const stop = new AbortController();
  const animations = [];
  function settle() {
    reel?.remove();
    stop.abort();
    animations.forEach(a => a.cancel());
  }
  const surface = intro ? window : picture;
  window.addEventListener('resize',settle,{signal:stop.signal});
  for (const event of ['scroll','pointerdown','keydown']) {
    surface.addEventListener(event,settle,{capture:true,signal:stop.signal,passive:true});
  }
  reduced.addEventListener('change',settle,{signal:stop.signal});
  boxes.forEach((b,i) => {
    if (b.top >= innerHeight) return;
    const dx = point.x - b.left - b.width/2;
    const dy = point.y - b.top - b.height/2;
    const stack = 'translate('+dx+'px,'+dy+'px) scale('+Math.min(.85,innerHeight*.48/b.height,innerWidth*.57/b.width)+') rotate('+[0,-5,4,-3,2,-2][i%6]+'deg)';
    const delay = intro ? 1950 : i*46;
    const frames = [
      {transform:stack,opacity:0},
      {opacity:1,offset:.25},
      {transform:'none',opacity:1}
    ];
    animations.push(nodes[i].animate(frames,{duration:intro?3000-delay:860,delay,
      easing:'cubic-bezier(.17,.76,.16,1)',fill:'backwards'}));
  });
  Promise.allSettled(animations.map(a=>a.finished)).then(settle);
}

function overview(animate) {
  const [title,place,frames] = selection[active];
  document.querySelector('#name').textContent = title+' / '+place;
  if (frames.length === 1) return show(0);
  expand.hidden = true;
  if (viewer.open) updateAddress();
  picture.className = 'sheet';
  prev.hidden = next.hidden = true;
  closeButton.textContent = 'Close ×';
  count.textContent = frames.length+' frames';
  if (animate) {
    tiles = frames.map((_,i) => {
      const tile = document.createElement('button');
      tile.append(photo(active,i));
      if (frames[i][4]) tile.className = 'clip';
      tile.onclick = () => { frame = i; show(0); closeButton.focus(); };
      return tile;
    });
  }
  const grid = document.createElement("div");
  grid.append(...tiles);
  picture.replaceChildren(grid);
  if (animate) {
    picture.scrollTop = 0;
    spread(tiles,origin);
  } else tiles[frame].focus();
}
function show(step) {
  picture.className = '';
  if (step && isArchive(active) && selection[active][2].length===1) {
    const n = archiveItems.indexOf(active);
    if (n >= 0) active = archiveItems[(n+step+archiveItems.length)%archiveItems.length];
  }
  closeButton.textContent = selection[active][2].length > 1 ? '← Grid' : 'Close ×';
  const [title,place,frames] = selection[active];
  frame = (frame + step + frames.length) % frames.length;
  document.querySelector('#name').textContent = title + ' / ' + place;
  const [source,,,alt,clip] = frames[frame];
  if (clip) {
    const media = document.createElement('video');
    media.controls = media.playsInline = true;
    media.src = clip;
    media.poster = source;
    media.setAttribute('aria-label',alt);
    picture.replaceChildren(media);
  } else picture.replaceChildren(photo(active,frame,true));
  expand.hidden = !document.fullscreenEnabled;
  updateAddress();
  const archive = frames.length===1 && archiveItems.includes(active);
  const total = archive ? archiveItems.length : frames.length;
  prev.hidden = next.hidden = total < 2;
  count.textContent = ((archive ? archiveItems.indexOf(active) : frame)+1)+' / '+total;
}
expand.onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen().catch(() => { expand.hidden = true; });
};
document.onfullscreenchange = () => { expand.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; };
closeButton.onclick = () => {
  if (!picture.className && selection[active][2].length > 1) overview(false);
  else closeProject();
};
prev.onclick = () => show(-1);
next.onclick = () => show(1);
viewer.onkeydown = e => {
  if (picture.className) return;
  if (e.key === 'ArrowLeft') show(-1);
  if (e.key === 'ArrowRight') show(1);
};
let start;
picture.ontouchstart = e => { start = e.touches[0]; };
picture.ontouchend = e => {
  if (picture.className || !start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY-start.clientY)) show(dx < 0 ? 1 : -1);
};

function opener(index, markup, start = 0) {
  const button = document.createElement('button');
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML = markup;
  button.dataset.project = selection[index][3];
  button.onclick = () => {
    history.pushState({fromGallery:true},'',location.href);
    openProject(index,button,start);
  };
  return button;
}

function updateAddress() {
  const url = new URL(location.href);
  url.searchParams.set('project',selection[active][3]);
  if (picture.className || selection[active][2].length===1) url.searchParams.delete('frame');
  else url.searchParams.set('frame',frame+1);
  history.replaceState(history.state,'',url);
}
function openProject(index, button, number = 0) {
  stopPreview();
  document.querySelectorAll('.films video').forEach(v=>v.pause());
  openerButton = button;
  active = index;
  frame = 0;
  const box = button.getBoundingClientRect();
  origin = {x:box.left+box.width/2,y:box.top+box.height/2};
  if (!viewer.open) viewer.showModal();
  overview(true);
  if (Number.isInteger(number) && number > 0 && number <= selection[index][2].length) show(number-1);
}
viewer.oncancel = event => {
  event.preventDefault();
  closeProject();
};
function closeProject() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  viewer.close();
  picture.replaceChildren();
  openerButton?.focus({preventScroll:true});
  const url = new URL(location.href);
  if (!url.searchParams.has('project')) return;
  if (history.state?.fromGallery) history.back();
  else {
    url.searchParams.delete('project');
    url.searchParams.delete('frame');
    history.replaceState(null,'',url);
  }
}

function restore() {
  const params = new URLSearchParams(location.search);
  const slug = params.get('project');
  if (!sharedProjectPage && unlistedProjects.has(slug)) {
    const target = new URL('share-' + slug + '.html', location.href);
    if (/^\d+$/.test(params.get('frame') || '')) target.searchParams.set('frame', params.get('frame'));
    location.replace(target);
    return;
  }
  const requested = sharedProjectPage || legacyPortraits.get(slug) || slug;
  const key = requested === 'life-outdoors' ? 'mt-ruth' : requested;
  const index = hiddenProjects.has(key) ? -1 : bySlug(key);
  const button = index >= 0 && document.querySelector('[data-project="'+key+'"]');
  if (button) {
    if (!history.state?.fromGallery) button.scrollIntoView({block:'center'});
    openProject(index,button,Number(params.get('frame')));
  } else if (viewer.open) closeProject();
  else if (!work) {
    const hash = location.hash.slice(1);
    const legacy = key || hash || params.get('category');
    const aliases = {'short-films':'films',film:'films',photography:'portraits','short-form':'films','young-and-beautiful':'films'};
    if (['investment','inquiry-form-section'].includes(legacy)) return location.replace('about.html#contact');
    const target = document.getElementById(aliases[legacy] || legacy) || (key ? document.querySelector('#films') : null);
    target?.scrollIntoView();
  }
}
window.addEventListener('popstate',restore);

function postcard() {
  const button = document.createElement('button');
  button.className = 'postcard';
  button.innerHTML = '<video muted loop playsinline preload="none" poster="assets/photos/jingfan-hd.jpg" aria-hidden="true"></video><span class="label"></span>';
  const clip = button.firstChild;
  let visible = false;
  let enabled = !reduced.matches;
  let ready = false;
  let usedFallback = false;
  // ponytail: keep initial Home poster-only until scrolling or explicit Play.
  function readyToPlay() {
    ready = true;
    update();
  }
  window.addEventListener('scroll',readyToPlay,{once:true,passive:true});
  function label() {
    const action = clip.paused ? 'Play' : 'Pause';
    button.lastChild.textContent = action;
    button.setAttribute('aria-label',action+' moving postcard of prayer flags');
  }
  function update() {
    if (!ready || !visible || !enabled || document.hidden || viewer.open || siteMenu.open) return clip.pause();
    // ponytail: choose once when visible, using actual display pixels.
    if (!clip.src) clip.src = clip.clientWidth * devicePixelRatio > 1280
      ? 'assets/photos/jingfan-1920.mp4' : 'assets/photos/jingfan-1280.mp4';
    clip.play().catch(label);
  }
  label();
  clip.onplay = clip.onpause = label;
  clip.onerror = () => {
    // Keep the poster and allow one fallback if the high rendition cannot load.
    if (usedFallback || !clip.src.endsWith('jingfan-1920.mp4')) return;
    usedFallback = true;
    clip.src = 'assets/photos/jingfan-1280.mp4';
    update();
  };
  button.onclick = () => {
    ready = true;
    enabled = clip.paused;
    update();
  };
  reduced.addEventListener('change', () => { enabled = !reduced.matches; update(); });
  document.addEventListener('visibilitychange',update);
  siteMenu.addEventListener('site-menu-change',update);
  new MutationObserver(update).observe(viewer,{attributes:true,attributeFilter:['open']});
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .25;
    update();
  },{threshold:.25}).observe(button);
  return button;
}

function gallery() {
  homepage.forEach(([slug,chosen], order) => {
    const index = bySlug(slug);
    const [title] = selection[index];
    const position = selection[index][2].findIndex(([id]) => id === chosen);
    const repeat = work.querySelector('[data-project="'+slug+'"]');
    const button = opener(index, '<span class="label">'+title+'</span>', repeat ? position+1 : 0);
    const cover = photo(index,Math.max(0,position));
    if (order < 3) cover.loading = 'eager';
    if (order%3 !== 2) cover.sizes = '(max-width:760px) 45vw, 31vw';
    // ponytail: keep the subject inside narrow portrait crops.
    const focus = {graduation:33, 'mt-baker':repeat ? 54 : 40, 'mt-ruth':68, 'jade-lake':68};
    if (focus[slug]) cover.style.objectPosition = focus[slug]+'% center';
    button.prepend(cover);
    work.append(button);
    if (order === 2) work.append(postcard());
  });
  // ponytail: one autoplay, no scroll lock. Skip when returning from Work.
  if (location.search.includes('project=') || scrollY || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;
  if (document.referrer.startsWith(location.origin+'/portfolio.html') && !location.search) return;
  requestAnimationFrame(() => {
    if (!scrollY) spread([...work.querySelectorAll('[aria-haspopup]')],{x:innerWidth/2,y:innerHeight/2},true);
  });
}

let preview, timer;
function stopPreview() {
  clearInterval(timer);
  preview?.remove();
}
function projectIndex() {
  const main = document.querySelector('#selected');

  const features = [
    ['Ruth Mountain','A single track runs from shadow into sunlight. Farther down the slope, the climbing party comes into view.'],
    ['Fire Hunters','On the beach at Batu Ferringhi, the flames trace the movements of the performers. A commission in Malaysia.'],
    ['another year','A birthday portrait in four frames, from the last light on gold balloons to a silhouette against the sky.']
  ];
  for (const [title,copy] of features) {
    const i = selection.findIndex(s => s[0] === title);
    const article = document.createElement('article');
    article.innerHTML = '<div>'+selection[i][1]+'<h2 class="project-title">'+title+'</h2><p>'+copy+'</p></div>';
    const action = opener(i,'View photographs →');
    action.setAttribute('aria-label','View photographs → '+title);
    article.lastChild.append(action);
    const cover = opener(i,'');
    const image = photo(i,0,true);
    image.sizes = '(max-width:760px) 92vw, 54vw';
    if (main.children.length) image.loading = 'lazy';
    cover.prepend(image);
    article.prepend(cover);
    main.append(article);
  }
  function move(x,y) {
    preview.style.left = Math.max(8,Math.min(innerWidth-328,x+25))+'px';
    preview.style.top = Math.max(8,Math.min(innerHeight-233,y-112))+'px';
  }

  selection.forEach(([title,place,frames,slug,group],i) => {
    if (group === 'archive' || hiddenProjects.has(slug) || unlistedProjects.has(slug)) return;
    const section = document.getElementById(group);
    const row = opener(i,'<span>'+String(section.children.length).padStart(2,'0')+'</span><strong>'+title+'</strong><small>'+place+'</small>↗');
    row.className = 'row';
    row.id = slug;
    if (matchMedia('(max-width:760px), (hover:none)').matches) {
      const thumb = photo(i,0);
      thumb.alt = '';
      thumb.sizes = '62px';
      row.children[0].replaceWith(thumb);
    }
    section.append(row);
    function peek(x,y) {
      if (!matchMedia('(hover:hover) and (min-width:761px)').matches) return;
      stopPreview();
      let position = 0;
      preview = photo(i,0);
      preview.id = 'peek';
      preview.alt = '';
      preview.loading = 'eager';
      move(x,y);
      document.body.append(preview);
      if (frames.length > 1 && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
        timer = setInterval(() => {
          position = (position+1)%Math.min(3,frames.length);
          if (document.hidden) return;
          const nextImage = photo(i,position);
          preview.srcset = nextImage.srcset;
          preview.src = nextImage.src;
        },1200);
      }
    }
    row.onpointerenter = e => peek(e.clientX,e.clientY);
    row.onpointermove = e => { if (preview?.isConnected) move(e.clientX,e.clientY); };
    row.onfocus = () => { if (row.matches(':focus-visible')) peek(innerWidth*.42,row.getBoundingClientRect().top); };
    row.onblur = row.onpointerleave = stopPreview;
  });
}

function archive() {
  const grid = document.querySelector('.archive-grid');
  const themes = document.querySelector('#themes');
  const categories = new Set(['All']);
  selection.forEach(([title,place,frames,slug],i) => {
    if (!isArchive(i) || hiddenProjects.has(slug)) return;
    categories.add(place);
    const tile = opener(i,'');
    tile.id = slug;
    tile.dataset.theme = place;
    const image = photo(i,0);
    if (image.alt === title) image.alt = '';
    image.sizes = '(max-width:760px) 45vw, 31vw';
    tile.append(image);
    const label = document.createElement('span');
    label.textContent = title;
    tile.append(label);
    grid.append(tile);
  });
  function filter(theme) {
    archiveItems = [];
    for (const tile of grid.children) {
      tile.hidden = theme !== 'All' && theme !== tile.dataset.theme;
      const i = bySlug(tile.id);
      if (!tile.hidden && selection[i][2].length === 1) archiveItems.push(i);
    }
    for (const button of themes.children) button.setAttribute('aria-pressed',button.textContent===theme);
  }
  for (const theme of categories) {
    const button = document.createElement('button');
    button.textContent = theme;
    button.onclick = () => {
      filter(theme);
      const url = new URL(location.href);
      url.hash = 'archive';
      url.searchParams.set('filter',theme.toLowerCase());
      history.replaceState(null,'',url);
    };
    themes.append(button);
  }
  const params = new URLSearchParams(location.search);
  const requested = params.get('filter');
  const aliases = {
    sakura:'Portraiture', portraits:'Portraiture', street:'Street photography',
    backpacking:'Travel', adventure:'Outdoors', 'prints:alpine':'Outdoors',
    'prints:urban':'Street photography', 'prints:travel':'Travel', 'prints:wildlife':'Wildlife'
  };
  const theme = aliases[requested] || [...categories].find(c=>c.toLowerCase()===requested);
  const project = selection[bySlug(params.get('project'))];
  filter(theme && (!project || project[1]===theme) ? theme : 'All');
}
if (sharedProjectPage) {
  const index = bySlug(sharedProjectPage);
  const cover = opener(index, '');
  cover.setAttribute('aria-label', 'View photographs from ' + selection[index][0]);
  cover.append(photo(index, 0, true));
  document.querySelector('#shared-gallery').append(cover);
  if (new URLSearchParams(location.search).has('frame')) restore();
} else if (work) gallery();
else {
  projectIndex();
  archive();
}
if (!sharedProjectPage) restore();
