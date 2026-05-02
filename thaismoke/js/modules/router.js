/**
 * ThaiSmoke — Router & History API Module
 */

let pendingCity = null;

export function getPendingCity() { return pendingCity; }
export function setPendingCity(city) { pendingCity = city; }

/**
 * Update browser history and navigation
 */
export function go(id, cityFilter, renderCallbacks = {}, pushState = true) {
  if (window.event && window.event.type === 'click') window.event.preventDefault();

  if (cityFilter) pendingCity = cityFilter;

  // Actual navigation logic
  const showPane = () => {
    // Hide all panes, show target
    document.querySelectorAll('.pane').forEach(p => p.classList.remove('on'));
    const target = document.getElementById(id);
    if (target) {
      target.classList.add('on');
    } else {
      console.warn(`[Router] Pane #${id} not found, defaulting to home`);
      const home = document.getElementById('home');
      if (home) home.classList.add('on');
    }

    // Update nav links
    document.querySelectorAll('.nav-menu a, .mobile-nav a').forEach(a => {
      a.classList.remove('active');
      a.removeAttribute('aria-current');
    });
    const navLinks = document.querySelectorAll(`[id="nl-${id}"], [id="mnl-${id}"]`);
    navLinks.forEach(link => {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    });

    // Focus management for accessibility
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }

    // Scroll to top
    if (window._lenis) {
      window._lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Trigger specific renders
    if (renderCallbacks[id]) {
      renderCallbacks[id]();
    }
  };

  // Push to history if requested
  if (pushState) {
    const url = id === 'home' ? '/' : `/${id}${cityFilter ? '/' + encodeURIComponent(cityFilter) : ''}`;
    window.history.pushState({ id, cityFilter }, '', url);
  }

  // Animation curtain
  const curtain = document.getElementById('page-curtain');
  if (curtain) {
    curtain.classList.remove('sweep');
    void curtain.offsetWidth; // force reflow
    curtain.classList.add('sweep');
    setTimeout(showPane, 260);
    setTimeout(() => curtain.classList.remove('sweep'), 580);
  } else {
    showPane();
  }
}

/**
 * Handle browser back/forward buttons
 */
export function initHistory(renderCallbacks = {}) {
  window.addEventListener('popstate', (e) => {
    const state = e.state;
    if (state && state.id) {
      go(state.id, state.cityFilter, renderCallbacks, false);
    } else {
      // Default to home if no state
      go('home', null, renderCallbacks, false);
    }
  });

  // Handle initial deep link
  const path = window.location.pathname.split('/').filter(Boolean);
  if (path.length > 0) {
    const paneId = path[0];
    const filter = path[1] ? decodeURIComponent(path[1]) : null;
    // Small delay to ensure everything is initialized
    setTimeout(() => go(paneId, filter, renderCallbacks, false), 100);
  }
}

/**
 * Initialize Scroll Progress Bar
 */
export function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? Math.min(100, (scrollTop / total) * 100) : 0;
    bar.style.width = pct + '%';
  };

  window.addEventListener('scroll', update, { passive: true });
}

/**
 * Navbar scroll behavior
 */
export function initNavbarScroll() {
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (!nav) return;
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });
}
