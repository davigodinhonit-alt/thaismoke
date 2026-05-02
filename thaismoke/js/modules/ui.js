/**
 * ThaiSmoke — UI Rendering Module
 */

import { go, getPendingCity, setPendingCity } from './router.js';
import { submitNewsletter } from './api.js';

let strainsBuilt = false;
let mapBuilt = false;
let _favorites = JSON.parse(localStorage.getItem('ts_favs') || '{}');
let _mapActiveCity = 'all';
let _strainTypeFilter = 'all';
let _openNowOnly = false;

const QUIZ_QUESTIONS = [
  {
    id: 'effect', q: 'What are you looking for?', icon: '✦',
    opts: [
      { val: 'creative',  label: 'Creative Energy',  icon: '🎨' },
      { val: 'relaxing',  label: 'Deep Relaxation',  icon: '🌊' },
      { val: 'social',    label: 'Social & Fun',      icon: '✨' },
      { val: 'sleepy',    label: 'Sleep Aid',         icon: '🌙' },
      { val: 'focused',   label: 'Focus & Clarity',   icon: '🎯' },
      { val: 'uplifting', label: 'Mood Lift',         icon: '☀️' },
    ]
  },
  {
    id: 'time', q: 'When will you use it?', icon: '◎',
    opts: [
      { val: 'morning',   label: 'Morning',   icon: '🌅' },
      { val: 'afternoon', label: 'Afternoon', icon: '🌤' },
      { val: 'evening',   label: 'Evening',   icon: '🌆' },
      { val: 'night',     label: 'Late Night', icon: '🌙' },
    ]
  },
  {
    id: 'exp', q: 'Your experience level?', icon: '◈',
    opts: [
      { val: 'novice',     label: 'First Time',   icon: '🌱' },
      { val: 'occasional', label: 'Occasional',   icon: '🍃' },
      { val: 'regular',    label: 'Regular',      icon: '🌿' },
      { val: 'experienced',label: 'Experienced',  icon: '🏆' },
    ]
  }
];
let _quizStep = 0;
let _quizAnswers = {};

/**
 * Update Page Metadata
 */
export function updateMetadata(title, description) {
  if (title) {
    document.title = `${title} | THAI SMOKE`;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = title;
  }
  if (description) {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = description;
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = description;
  }
}

/**
 * Render Cities Editorial
 */
export function renderCities(region = 'all') {
  updateMetadata('Cities & Regions', 'Explore the best cannabis destinations across Thailand.');
  const container = document.getElementById('citiesEditorial');
  if (!container) return;

  const data = region === 'all' ? window.CITIES : window.CITIES.filter(c => c.region === region);

  container.innerHTML = data.map((c, i) => `
    <div class="city-row reveal" onclick="window.app.go('shops','${c.name}')" style="cursor:pointer">
      <div class="city-row-num">${String(i + 1).padStart(2, '0')}</div>
      <div class="city-row-thumb"><img src="${c.img}" alt="${c.name}" loading="lazy"></div>
      <div class="city-row-body">
        <div class="city-row-name">${c.name}</div>
        <div class="city-row-sub">${c.areas}</div>
      </div>
      <div class="city-row-desc">${c.desc}</div>
      <div class="city-row-meta">
        <div class="city-row-shops">${c.shops}+</div>
        <div class="city-row-region">${c.badge || c.region}</div>
      </div>
    </div>`).join('');

  observeReveal();
}

/**
 * Filter Cities by Region
 */
export function filterRegion(r, btn) {
  document.querySelectorAll('.rf-btn').forEach(b => b.classList.remove('on'));
  if (btn) btn.classList.add('on');
  renderCities(r);
}

/**
 * Render Shop Directory
 */
export function renderShops() {
  updateMetadata('Premium Dispensaries', 'Verified cannabis shops in Thailand, curated for quality and experience.');
  const pendingCity = getPendingCity();
  if (pendingCity) {
    const sel = document.getElementById('shopCity');
    if (sel) {
      for (let o of sel.options) {
        if (o.value === pendingCity) { o.selected = true; break; }
      }
    }
    setPendingCity(null);
  }

  const q = (document.getElementById('shopQ') || {}).value?.toLowerCase() || '';
  const city = (document.getElementById('shopCity') || {}).value || '';
  const type = (document.getElementById('shopType') || {}).value || '';

  const list = window.SHOPS.filter(s => {
    const mq = !q || s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q);
    const mc = !city || s.city === city;
    const mt = !type || s.type === type || s.tags.includes(type);
    return mq && mc && mt;
  });

  const cnt = document.getElementById('shopCount');
  if (cnt) cnt.textContent = `${list.length} of ${window.SHOPS.length} shops`;

  const body = document.getElementById('shopsBody');
  if (!body) return;

  body.innerHTML = list.map(s => {
    const openBadge = shopOpenNow(s);
    const websiteBtn = s.website
      ? `<a class="sr-website" href="${s.website}" target="_blank" rel="noopener" onclick="event.stopPropagation()">↗ Site</a>`
      : '';
    return `
    <div class="shop-row" onclick="window.app.showShopDetail('${s.name.replace(/'/g, "\\'")}')">
      <div class="sr-num">${String(s.rank).padStart(2, '0')}</div>
      ${s.img ? `<div class="sr-thumb"><img src="${s.img}" alt="${s.name}" loading="lazy" onerror="this.parentElement.style.display='none'"></div>` : ''}
      <div class="sr-main">
        <div class="sr-name">${s.name} ${openBadge}</div>
        <div class="sr-loc">📍 ${s.city} · ${s.area} ${websiteBtn}</div>
      </div>
      <div class="sr-type">${s.type}</div>
      <div class="sr-tags">${s.tags.slice(0,3).map(t => `<span class="sr-tag">${t}</span>`).join('')}</div>
      <div class="sr-rating">
        ${s.rating}
        <div class="sr-rating-sub">${s.reviews.toLocaleString()} reviews</div>
      </div>
    </div>`;
  }).join('');
}

/**
 * Check if shop is open now
 */
function shopOpenNow(shop) {
  const h = shop.hours;
  if (!h || h === 'By appointment' || h === '24 hours') {
    return h === '24 hours' ? '<span class="sr-open-badge open">24/7</span>' : '';
  }
  try {
    const now = new Date();
    const cur = now.getHours() * 60 + now.getMinutes();
    const [openStr, closeStr] = h.split('–');
    const toMin = t => {
      const [hh, mm] = t.trim().split(':').map(Number);
      return hh * 60 + (mm || 0);
    };
    const openMin = toMin(openStr);
    let closeMin = toMin(closeStr);
    if (closeMin < openMin) closeMin += 24 * 60;
    const curAdj = cur < openMin ? cur + 24 * 60 : cur;
    return (curAdj >= openMin && curAdj < closeMin)
      ? '<span class="sr-open-badge open">Open</span>'
      : '<span class="sr-open-badge closed">Closed</span>';
  } catch { return ''; }
}

/**
 * Render Strain Cards
 */
export function filterStrains(query, type) {
  if (query !== undefined) window._strainQuery = query;
  if (type !== undefined) {
    _strainTypeFilter = type;
    document.querySelectorAll('.stf-btn').forEach(b => {
      b.classList.toggle('on', b.dataset.type === type);
    });
  }
  const q = (window._strainQuery || '').toLowerCase();
  const t = _strainTypeFilter;
  document.querySelectorAll('.strain-card').forEach(card => {
    const name = card.dataset.name?.toLowerCase() || '';
    const cardType = card.dataset.type || '';
    const visible = (!q || name.includes(q)) && (t === 'all' || cardType === t);
    card.style.display = visible ? '' : 'none';
  });
}

export function renderStrains() {
  updateMetadata('Strain Guide', 'Editorial review of the finest cannabis genetics available in the Thai market.');

  // Inject search bar once
  const grid = document.getElementById('strainsGrid');
  if (!grid) return;
  if (!document.querySelector('.strain-search-bar')) {
    const bar = document.createElement('div');
    bar.className = 'strain-search-bar';
    bar.innerHTML = `
      <input class="strain-s-input" type="text" placeholder="Search strains…"
             oninput="window.app.filterStrains(this.value, undefined)">
      <div class="stf-btns">
        <button class="stf-btn on" data-type="all" onclick="window.app.filterStrains(undefined,'all')">All</button>
        <button class="stf-btn sativa" data-type="sativa" onclick="window.app.filterStrains(undefined,'sativa')">Sativa</button>
        <button class="stf-btn indica" data-type="indica" onclick="window.app.filterStrains(undefined,'indica')">Indica</button>
        <button class="stf-btn hybrid" data-type="hybrid" onclick="window.app.filterStrains(undefined,'hybrid')">Hybrid</button>
      </div>`;
    grid.parentElement.insertBefore(bar, grid);
  }

  if (strainsBuilt) return;
  strainsBuilt = true;

  g.innerHTML = window.STRAINS.map((s, i) => `
    <div class="strain-card reveal" data-name="${s.name.toLowerCase()}" data-type="${s.type}" onclick="window.app.showStrainDetail(${i})">
      <div class="sc-img">
        ${s.img
          ? `<img src="${s.img}" alt="${s.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
          : ''}
        <div class="sc-img-fallback ${s.type}" style="${s.img ? 'display:none' : ''}">
          <svg class="sc-img-leaf" viewBox="0 0 100 100" fill="none">
            <path d="M50 5 C50 5 15 35 15 65 C15 82 31 95 50 95 C69 95 85 82 85 65 C85 35 50 5 50 5Z" fill="currentColor" opacity="0.4"/>
            <line x1="50" y1="95" x2="50" y2="30" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
          </svg>
        </div>
        <div class="sc-img-overlay"></div>
        <div class="sc-img-num">${String(i + 1).padStart(2, '0')}</div>
      </div>
      <div class="sc-body">
        <div class="sc-type ${s.type}">${s.type}</div>
        <div class="sc-name">${s.name}</div>
        <div class="sc-origin">📍 ${s.origin}</div>
        <div class="sc-desc">${s.desc}</div>
        <div class="sc-bars">
          <div class="sc-bar-row">
            <div class="sc-bar-label">THC</div>
            <div class="sc-bar-track"><div class="sc-bar-fill thc" style="width:0" data-w="${Math.min(s.thc / 35 * 100, 100).toFixed(1)}%"></div></div>
            <div class="sc-bar-val">${s.thc}%</div>
          </div>
          <div class="sc-bar-row">
            <div class="sc-bar-label">CBD</div>
            <div class="sc-bar-track"><div class="sc-bar-fill cbd" style="width:0" data-w="${Math.min(s.cbd / 10 * 100, 100).toFixed(1)}%"></div></div>
            <div class="sc-bar-val">${s.cbd}%</div>
          </div>
        </div>
        <div class="sc-effects">${s.effects.map(e => `<span class="sc-eff">${e}</span>`).join('')}</div>
      </div>
    </div>`).join('');

  // Re-observe for staggers
  observeReveal();

  // Lazy bar fills
  document.querySelectorAll('.sc-bar-fill').forEach(bar => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { bar.style.width = bar.dataset.w; obs.disconnect(); }
      });
    }, { threshold: 0.3 });
    obs.observe(bar);
  });

  // Animation stagger
  requestAnimationFrame(() => {
    document.querySelectorAll('.strains-grid .strain-card').forEach((card, i) => {
      setTimeout(() => card.classList.add('sc-visible'), i * 70);
    });
  });
}

/**
 * Render Journal/Blog
 */
export function renderBlog() {
  updateMetadata('The Journal', 'Exclusive insights into the evolving Thai cannabis culture and regulations.');
  const g = document.getElementById('blogCards');
  if (!g || g.innerHTML) return;
  g.innerHTML = window.BLOG.map((p, i) => `
    <div class="bc">
      <div class="bc-num">${String(i + 2).padStart(2, '0')}</div>
      <div class="bc-cat">${p.cat}</div>
      <div class="bc-title">${p.title}</div>
      <div class="bc-excerpt">${p.excerpt}</div>
      <div class="bc-meta">${p.date} · ${p.read} read</div>
    </div>`).join('');
}

/**
 * Intersection Observer for scroll reveals
 */
export function observeReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/**
 * Show Strain Detail in Drawer
 */
export function showStrainDetail(idx) {
  const s = window.STRAINS[idx];
  const levelDots = Array.from({ length: 5 }, (_, i) =>
    `<div class="d-level-dot ${i < s.level ? 'on' : ''}"></div>`
  ).join('');
  const levelLabel = ['No Effect', 'Beginner', 'Moderate', 'Intermediate', 'Experienced', 'Expert Only'][s.level] || 'Moderate';

  document.getElementById('detailContent').innerHTML = `
    ${s.img
      ? `<img class="d-hero-img" src="${s.img}" alt="${s.name}" onerror="this.style.display='none'">`
      : `<div class="d-hero-img-fallback ${s.type}">${s.name.charAt(0)}</div>`}
    <div class="d-body">
      <span class="d-badge ${s.type}">${s.type}</span>
      <div class="d-title">${s.name}</div>
      <div class="d-origin">📍 ${s.origin}</div>
      <div class="d-desc">${s.desc}</div>

      <div class="d-stats">
        <div class="d-stat"><div class="d-stat-n">${s.thc}%</div><div class="d-stat-l">THC</div></div>
        <div class="d-stat"><div class="d-stat-n">${s.cbd}%</div><div class="d-stat-l">CBD</div></div>
        <div class="d-stat"><div class="d-stat-n">${s.effects.length}</div><div class="d-stat-l">Effects</div></div>
      </div>

      <div class="d-section-label">Experience Level</div>
      <div class="d-level">${levelDots}</div>
      <div style="font-family:'DM Mono',monospace;font-size:10px;color:var(--dim);letter-spacing:2px;margin-bottom:28px;text-transform:uppercase">${levelLabel}</div>

      <div class="d-section-label">THC / CBD</div>
      <div class="d-bars">
        <div class="d-bar-row">
          <div class="d-bar-label">THC</div>
          <div class="d-bar-track"><div class="d-bar-fill thc" style="width:0" data-w="${Math.min(s.thc / 35 * 100, 100).toFixed(1)}%"></div></div>
          <div class="d-bar-val">${s.thc}%</div>
        </div>
        <div class="d-bar-row">
          <div class="d-bar-label">CBD</div>
          <div class="d-bar-track"><div class="d-bar-fill cbd" style="width:0" data-w="${Math.min(s.cbd / 10 * 100, 100).toFixed(1)}%"></div></div>
          <div class="d-bar-val">${s.cbd}%</div>
        </div>
      </div>

      <div class="d-section-label">Effects</div>
      <div class="d-pills">${s.effects.map(e => `<span class="d-pill effect">${e}</span>`).join('')}</div>

      <div class="d-section-label">Aroma Profile</div>
      <div class="d-pills">${s.aroma.map(a => `<span class="d-pill aroma">🌿 ${a}</span>`).join('')}</div>

      <div class="d-section-label">Flavor Notes</div>
      <div class="d-pills">${s.flavor.map(f => `<span class="d-pill flavor">✦ ${f}</span>`).join('')}</div>

      ${s.terpenes && s.terpenes.length ? `
      <div class="d-section-label">Terpene Profile</div>
      <div class="d-terpenes">
        ${s.terpenes.map(t => `
          <div class="d-terp-row">
            <div class="d-terp-name">${t.name}</div>
            <div class="d-terp-track"><div class="d-terp-fill" style="width:0" data-w="${t.pct}%"></div></div>
            <div class="d-terp-pct">${t.pct}%</div>
          </div>`).join('')}
      </div>` : ''}

      <button class="d-cta" onclick="window.app.go('shops')">Find In Directory <span>→</span></button>
      <button class="fav-btn ${_favorites['strain_'+idx] ? 'active' : ''}" style="margin:12px auto 0;display:flex"
              onclick="event.stopPropagation();window.app.toggleFavorite('strain',${idx})">
        ${_favorites['strain_'+idx] ? '♥' : '♡'}
      </button>
    </div>`;

  openDrawer();

  setTimeout(() => {
    document.querySelectorAll('#detailContent .d-bar-fill, #detailContent .d-terp-fill').forEach(bar => {
      bar.style.width = bar.dataset.w || bar.style.width;
    });
  }, 120);
}

/**
 * Show Shop Detail in Drawer
 */
export function showShopDetail(shopName) {
  const s = window.SHOPS.find(x => x.name === shopName);
  if (!s) return;

  document.getElementById('detailContent').innerHTML = `
    ${s.img
      ? `<img class="d-hero-img" src="${s.img}" alt="${s.name}" style="width:100%;height:240px;object-fit:cover;display:block" onerror="this.style.display='none';this.insertAdjacentHTML('afterend','<div class=\\'d-hero-img-fallback shop\\' style=\\'height:240px\\'>${s.name.charAt(0)}</div>')">`
      : `<div class="d-hero-img-fallback shop" style="height:240px">${s.name.charAt(0)}</div>`}
    <div class="d-body">
      <span class="d-badge shop">${s.type}</span>
      <div class="d-title">${s.name}</div>
      <div class="d-origin">📍 ${s.city} · ${s.area}</div>
      <div class="d-desc">${s.desc}</div>

      <div class="d-stats">
        <div class="d-stat"><div class="d-stat-n">${s.rating}</div><div class="d-stat-l">Rating</div></div>
        <div class="d-stat"><div class="d-stat-n">${s.reviews.toLocaleString()}</div><div class="d-stat-l">Reviews</div></div>
        <div class="d-stat"><div class="d-stat-n">${s.price}</div><div class="d-stat-l">Price</div></div>
      </div>

      <div class="d-section-label">Tags</div>
      <div class="d-tags">${s.tags.map(t => `<span class="d-tag">${t}</span>`).join('')}</div>

      <button class="d-cta" onclick="window.app.go('map-page')">View on Map <span>→</span></button>
    </div>`;

  openDrawer();
}

/**
 * Drawer Controls
 */
export function openDrawer() {
  document.getElementById('detailOverlay').classList.add('open');
  document.getElementById('detailDrawer').classList.add('open');
  document.body.style.overflow = 'hidden';
}

export function closeDrawer() {
  document.getElementById('detailOverlay').classList.remove('open');
  document.getElementById('detailDrawer').classList.remove('open');
  document.body.style.overflow = '';
}

/* ═══════════════════════════════════════════
   STRAIN FINDER QUIZ
   ═══════════════════════════════════════════ */
export function openStrainQuiz() {
  _quizStep = 0;
  _quizAnswers = {};
  _renderQuizStep();
  document.getElementById('sfqOverlay').classList.add('open');
  document.getElementById('sfqPanel').classList.add('open');
  document.body.style.overflow = 'hidden';
}

export function closeStrainQuiz() {
  document.getElementById('sfqOverlay').classList.remove('open');
  document.getElementById('sfqPanel').classList.remove('open');
  document.body.style.overflow = '';
}

export function quizAnswer(id, val) {
  _quizAnswers[id] = val;
  _quizStep++;
  _renderQuizStep();
}

export function quizBack() {
  if (_quizStep > 0) { _quizStep--; _renderQuizStep(); }
}

function _renderQuizStep() {
  const body = document.getElementById('sfqBody');
  if (!body) return;
  if (_quizStep >= QUIZ_QUESTIONS.length) { _showQuizResult(body); return; }
  const q = QUIZ_QUESTIONS[_quizStep];
  body.innerHTML = `
    <div class="sfq-progress">
      ${QUIZ_QUESTIONS.map((_, i) => `<div class="sfq-dot ${i <= _quizStep ? 'on' : ''}"></div>`).join('')}
    </div>
    <span class="sfq-q-icon">${q.icon}</span>
    <div class="sfq-q-text">${q.q}</div>
    <div class="sfq-opts">
      ${q.opts.map(o => `
        <button class="sfq-opt" onclick="window.app.quizAnswer('${q.id}','${o.val}')">
          <span class="sfq-opt-icon">${o.icon}</span>
          <span class="sfq-opt-label">${o.label}</span>
        </button>`).join('')}
    </div>
    ${_quizStep > 0 ? `<button class="sfq-back" onclick="window.app.quizBack()">← Back</button>` : ''}`;
}

function _showQuizResult(body) {
  const scores = (window.STRAINS || []).map((s, i) => {
    const qm = s.quizMatch || {};
    let score = 0;
    if (qm.effect === _quizAnswers.effect) score += 3;
    if (qm.time === _quizAnswers.time) score += 2;
    if (qm.exp === _quizAnswers.exp) score += 1;
    // bonus: match experience level via strain.level
    if (_quizAnswers.exp === 'novice' && s.level <= 2) score += 1;
    if (_quizAnswers.exp === 'experienced' && s.level >= 4) score += 1;
    return { strain: s, idx: i, score };
  }).sort((a, b) => b.score - a.score).slice(0, 3);

  body.innerHTML = `
    <div class="sfq-result">
      <span class="sfq-result-icon">✦</span>
      <div class="sfq-result-title">Your Perfect Match</div>
      <div class="sfq-result-cards">
        ${scores.map((r, rank) => `
          <div class="sfq-result-card ${rank === 0 ? 'top' : ''}"
               onclick="window.app.showStrainDetail(${r.idx});window.app.closeStrainQuiz()">
            ${rank === 0 ? '<div class="sfq-result-badge">Best Match</div>' : ''}
            <div class="sfq-result-name">${r.strain.name}</div>
            <div class="sfq-result-type ${r.strain.type}">${r.strain.type}</div>
            <div class="sfq-result-thc">THC ${r.strain.thc}% · CBD ${r.strain.cbd}%</div>
            <div class="sfq-result-effects">${r.strain.effects.slice(0, 3).join(' · ')}</div>
            <div class="sfq-result-arrow">View strain →</div>
          </div>`).join('')}
      </div>
      <button class="sfq-restart" onclick="window.app.openStrainQuiz()">Try Again</button>
    </div>`;
}

/* ═══════════════════════════════════════════
   MAP
   ═══════════════════════════════════════════ */
export function renderMap() {
  updateMetadata('Interactive Map', 'Find verified cannabis dispensaries across Thailand.');
  if (mapBuilt) { _renderMapList(); return; }
  mapBuilt = true;

  const cityRow = document.getElementById('mapCityRow');
  if (cityRow && window.MAP_PINS) {
    const cities = ['All', ...new Set(window.MAP_PINS.map(p => p.city))];
    cityRow.innerHTML = cities.map(c =>
      `<button class="map-city-btn ${c === 'All' ? 'on' : ''}"
               onclick="window.app.filterMapCity('${c}',this)">${c}</button>`
    ).join('');
  }

  _renderMapList();
  _renderMapPins();
}

function _renderMapList() {
  const list = document.getElementById('mapList');
  if (!list || !window.MAP_PINS) return;
  const q = (document.getElementById('mapQ')?.value || '').toLowerCase();
  const pins = window.MAP_PINS.filter(p => {
    const cityMatch = _mapActiveCity === 'All' || _mapActiveCity === 'all' || p.city === _mapActiveCity;
    const searchMatch = !q || p.name.toLowerCase().includes(q);
    return cityMatch && searchMatch;
  });
  list.innerHTML = pins.length
    ? pins.map(p => `
      <div class="map-entry" data-pin="${p.name}" onclick="window.app.highlightPin('${p.name.replace(/'/g, "\\'")}')">
        <div class="map-entry-dot ${p.premium ? 'premium' : ''}"></div>
        <div class="map-entry-body">
          <div class="map-entry-name">${p.name}</div>
          <div class="map-entry-city">${p.city}${p.tags?.length ? ' · ' + p.tags.slice(0,2).join(' · ') : ''}</div>
        </div>
        ${p.rating ? `<div class="map-entry-rating">${p.rating}★</div>` : ''}
      </div>`).join('')
    : `<div style="padding:24px;text-align:center;color:var(--dim);font-family:'DM Mono',monospace;font-size:11px;letter-spacing:2px">NO RESULTS</div>`;
}

function _renderMapPins() {
  const svg = document.getElementById('mapSvg');
  if (!svg || !window.MAP_PINS) return;
  const existing = svg.querySelectorAll('.map-pin-group');
  existing.forEach(e => e.remove());

  window.MAP_PINS.forEach(p => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', `map-pin-group ${p.premium ? 'premium' : ''}`);
    g.setAttribute('data-name', p.name);
    g.style.cursor = 'pointer';

    const pulse = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    pulse.setAttribute('cx', p.x); pulse.setAttribute('cy', p.y);
    pulse.setAttribute('r', '14'); pulse.setAttribute('fill', p.premium ? 'rgba(184,150,62,0.15)' : 'rgba(255,255,255,0.05)');
    pulse.style.transition = 'r 0.3s, opacity 0.3s';

    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
    dot.setAttribute('r', '6');
    dot.setAttribute('fill', p.premium ? '#B8963E' : '#6B6560');
    dot.setAttribute('stroke', p.premium ? '#D4AF5A' : '#888');
    dot.setAttribute('stroke-width', '1.5');
    dot.style.transition = 'r 0.2s, fill 0.2s';

    g.appendChild(pulse); g.appendChild(dot);

    g.addEventListener('mouseenter', () => {
      dot.setAttribute('r', '9');
      dot.setAttribute('fill', '#D4AF5A');
      pulse.setAttribute('r', '18');
      _showMapTooltip(p);
    });
    g.addEventListener('mouseleave', () => {
      dot.setAttribute('r', p.premium ? '7' : '6');
      dot.setAttribute('fill', p.premium ? '#B8963E' : '#6B6560');
      pulse.setAttribute('r', '14');
      _hideMapTooltip();
    });
    g.addEventListener('click', () => {
      highlightPin(p.name);
      const shop = (window.SHOPS || []).find(s => s.name === p.name);
      if (shop) window.app.showShopDetail(p.name);
    });

    svg.appendChild(g);
  });
}

let _tooltipEl = null;
function _showMapTooltip(p) {
  if (!_tooltipEl) {
    _tooltipEl = document.createElement('div');
    _tooltipEl.className = 'map-pin-tooltip';
    _tooltipEl.innerHTML = '<div class="map-pin-tooltip-name"></div><div class="map-pin-tooltip-city"></div>';
    document.getElementById('mapView').appendChild(_tooltipEl);
  }
  _tooltipEl.querySelector('.map-pin-tooltip-name').textContent = p.name;
  _tooltipEl.querySelector('.map-pin-tooltip-city').textContent = `${p.city}${p.rating ? ' · ' + p.rating + '★' : ''}`;
  _tooltipEl.style.left = (p.x / 500 * 100) + '%';
  _tooltipEl.style.top = (p.y / 650 * 100) + '%';
  _tooltipEl.classList.add('show');
}
function _hideMapTooltip() {
  if (_tooltipEl) _tooltipEl.classList.remove('show');
}

export function filterMapEntries() {
  _renderMapList();
}

export function filterMapCity(city, btn) {
  _mapActiveCity = city;
  document.querySelectorAll('.map-city-btn').forEach(b => b.classList.remove('on'));
  if (btn) btn.classList.add('on');
  _renderMapList();
  // Highlight pins for the city
  document.querySelectorAll('.map-pin-group').forEach(g => {
    const pin = window.MAP_PINS?.find(p => p.name === g.dataset.name);
    g.style.opacity = (city === 'All' || !pin || pin.city === city) ? '1' : '0.25';
  });
}

export function highlightPin(name) {
  document.querySelectorAll('.map-entry').forEach(e => {
    e.classList.toggle('active', e.dataset.pin === name);
  });
  document.querySelectorAll('.map-pin-group').forEach(g => {
    const isTarget = g.dataset.name === name;
    const dot = g.querySelectorAll('circle')[1];
    if (dot) {
      dot.setAttribute('r', isTarget ? '10' : '6');
      dot.setAttribute('fill', isTarget ? '#D4AF5A' : (g.classList.contains('premium') ? '#B8963E' : '#6B6560'));
    }
  });
}

/* ═══════════════════════════════════════════
   TOAST · FAVORITES · SCROLL-TOP
   ═══════════════════════════════════════════ */
let _toastTimer;
export function showToast(msg, icon = '✦') {
  let el = document.getElementById('ts-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'ts-toast';
    el.innerHTML = `<span class="ti"></span><span class="tm"></span>`;
    document.body.appendChild(el);
  }
  el.querySelector('.ti').textContent = icon;
  el.querySelector('.tm').textContent = msg;
  el.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

export function toggleFavorite(type, id) {
  const key = `${type}_${id}`;
  if (_favorites[key]) {
    delete _favorites[key];
    showToast('Removed from favorites', '♡');
  } else {
    _favorites[key] = true;
    showToast('Saved to favorites', '♥');
  }
  localStorage.setItem('ts_favs', JSON.stringify(_favorites));
  // Update any visible fav buttons
  document.querySelectorAll(`.fav-btn`).forEach(btn => {
    if (btn.closest(`[data-fav-id="${key}"]`)) {
      btn.classList.toggle('active', !!_favorites[key]);
      btn.textContent = _favorites[key] ? '♥' : '♡';
    }
  });
}

export function initScrollTop() {
  let el = document.getElementById('scroll-top');
  if (!el) {
    el = document.createElement('button');
    el.id = 'scroll-top';
    el.innerHTML = '↑';
    el.title = 'Back to top';
    el.onclick = () => {
      if (window._lenis) window._lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    document.body.appendChild(el);
  }
  window.addEventListener('scroll', () => {
    el.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
}

/**
 * Handle Newsletter form submission
 */
export function nlSubmit(form) {
  const nameEl = form.querySelector('[type=text]');
  const emailEl = form.querySelector('[type=email]');
  const name = nameEl ? nameEl.value.trim() : '';
  const email = emailEl ? emailEl.value.trim() : '';

  if (!name) { nameEl && nameEl.focus(); return; }
  if (!email || !email.includes('@')) { emailEl && emailEl.focus(); return; }

  submitNewsletter(name, email);

  const wrap = form.closest('.lc-form-wrap') || form.parentElement;
  wrap.innerHTML = `
    <div style="text-align:center;padding:16px 0">
      <div style="font-size:42px;margin-bottom:16px;animation:lm-pulse 2s ease infinite">✦</div>
      <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--paper);margin-bottom:10px;line-height:1.2">
        You're in. <em style="color:var(--gold2)">Welcome.</em>
      </div>
      <p style="font-family:'DM Mono',monospace;font-size:11px;letter-spacing:2px;color:var(--dim);text-transform:uppercase;line-height:1.8">
        First dispatch arrives this month.<br>Check your inbox.
      </p>
    </div>`;
}
