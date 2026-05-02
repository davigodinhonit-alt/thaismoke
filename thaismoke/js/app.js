/**
 * ThaiSmoke — Application Entry Point
 */

import * as router from './modules/router.js';
import * as api from './modules/api.js';
import * as ui from './modules/ui.js';
import * as anim from './modules/animations.js';
import { forceEntry } from './modules/fix.js';

const renderCallbacks = {
  cities:    () => ui.renderCities(),
  shops:     () => ui.renderShops(),
  strains:   () => ui.renderStrains(),
  blog:      () => ui.renderBlog(),
  'map-page': () => ui.renderMap(),
};

// Global access for legacy HTML onclicks
window.app = {
  go:              (id, city) => router.go(id, city, renderCallbacks),
  renderShops:     ui.renderShops,
  setCurrency:     api.setCurrency,
  nlSubmit:        ui.nlSubmit,
  showStrainDetail: ui.showStrainDetail,
  showShopDetail:  ui.showShopDetail,
  closeDetail:     ui.closeDrawer,
  filterRegion:    ui.filterRegion,
  // Quiz
  openStrainQuiz:  ui.openStrainQuiz,
  closeStrainQuiz: ui.closeStrainQuiz,
  quizAnswer:      ui.quizAnswer,
  quizBack:        ui.quizBack,
  // Map
  filterMapEntries: ui.filterMapEntries,
  filterMapCity:   ui.filterMapCity,
  highlightPin:    ui.highlightPin,
  renderMap:       ui.renderMap,
  // Strains
  filterStrains:   ui.filterStrains,
  // Utils
  showToast:       ui.showToast,
  toggleFavorite:  ui.toggleFavorite,
};

// Aliases for HTML compatibility
window.go               = window.app.go;
window.renderShops      = window.app.renderShops;
window.setCurrency      = window.app.setCurrency;
window.nlSubmit         = window.app.nlSubmit;
window.filterRegion     = window.app.filterRegion;
window.closeDetail      = window.app.closeDetail;
window.openStrainQuiz   = window.app.openStrainQuiz;
window.closeStrainQuiz  = window.app.closeStrainQuiz;
window.filterMapEntries = window.app.filterMapEntries;

document.addEventListener('DOMContentLoaded', () => {
  console.log('[ThaiSmoke] Initializing Premium SPA...');

  try {
    // 1. Initializations
    anim.initLenis();
    anim.initSmokeLoader();
    anim.initHeroGSAP();
    anim.initParallax();
    anim.initMouseInteractions();

    router.initScrollProgress();
    router.initNavbarScroll();
    router.initHistory(renderCallbacks);

    api.fetchRates();

    // 2. Initial Rendering
    ui.observeReveal();
    ui.initScrollTop();

    // Force show home if no pane is active and no deep link handled
    setTimeout(() => {
      if (!document.querySelector('.pane.on')) {
        router.go('home', null, renderCallbacks, false);
      }
    }, 500);

    // 3. Ticker simulation
    const ticker = document.getElementById('tickerTrack');
    if (ticker) {
      const items = ['100% INDEPENDENT', 'VERIFIED DISPENSARIES', 'ADULTS 18+', 'NO PAID PLACEMENTS', 'MONTHLY UPDATES', 'LEGAL CANNABIS'];
      ticker.innerHTML = items.map(i => `<div class="ticker-item">${i}</div>`).join('').repeat(4);
    }

    console.log('[ThaiSmoke] Initialization complete');
  } catch (err) {
    console.error('[ThaiSmoke] Initialization failed:', err);
    forceEntry(); // Fallback to ensure site is visible
  }

  // Emergency timeout: if loader is still there after 8 seconds, force entry
  setTimeout(forceEntry, 8000);
});
