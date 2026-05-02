/* ════════════════════════════════════════════════
   ThaiSmoke — Premium JS
   Roda após GSAP + Lenis. Não conflita.
   ════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Gold scroll progress bar ───────────────── */
  var bar = document.createElement('div');
  bar.id = 'px-ts-bar';
  document.body.prepend(bar);

  window.addEventListener('scroll', function () {
    var total = document.body.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
  }, { passive: true });

  /* ── Editorial section numbers ──────────────── */
  /* Applies after GSAP loader (3500ms delay in app.js) */
  setTimeout(function () {
    var map = [
      ['#home',        '01'],
      ['#cities',      '02'],
      ['#shops',       '03'],
      ['#strains',     '04'],
      ['#tips',        '05'],
      ['#blog',        '06'],
    ];
    map.forEach(function (pair) {
      var el = document.querySelector(pair[0]);
      if (!el) return;
      el.setAttribute('data-num', pair[1]);
      el.classList.add('px-ts-num');
    });
  }, 3600);

  /* ── Gold line draw on .divider-like elements ── */
  function watch(sel, thr, cb) {
    document.querySelectorAll(sel).forEach(function (el) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { cb(e.target); }
        });
      }, { threshold: thr }).observe(el);
    });
  }

  watch('[class*="divider"], [class*="section-line"], hr', 0.5, function (el) {
    el.classList.add('px-ts-line');
    setTimeout(function () { el.classList.add('px-drawn'); }, 150);
  });

})();
