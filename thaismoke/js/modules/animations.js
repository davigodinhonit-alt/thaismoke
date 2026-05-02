/**
 * ThaiSmoke — Animations Module
 */

let smokeAnimId;
let noiseT = 0;

/**
 * Initialize Smoke Loader
 */
export function initSmokeLoader() {
  const canvas = document.getElementById('smokeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function noise2(x, y, t) {
    return (
      Math.sin(x * 0.9 + t * 0.7) * Math.cos(y * 0.6 - t * 0.4) * 0.5 +
      Math.sin(x * 1.7 - t * 0.5) * Math.sin(y * 1.3 + t * 0.3) * 0.3 +
      Math.cos(x * 0.4 + t * 0.9) * Math.cos(y * 2.1 - t * 0.2) * 0.2
    );
  }

  const COLUMNS = [0.18, 0.30, 0.43, 0.57, 0.70, 0.82];

  class Puff {
    constructor(idx, delay) {
      this.col = idx % COLUMNS.length;
      this.delay = delay;
      this.seed = Math.random() * 80;
      this.warm = Math.random() > 0.38;
      this.reset();
      this.life = -delay;
    }
    reset() {
      const cx = W * COLUMNS[this.col];
      this.x = cx + (Math.random() - 0.5) * W * 0.08;
      this.y = H * 0.76 + (Math.random() - 0.5) * 18;
      this.sz = 28 + Math.random() * 55;
      this.vx = (Math.random() - 0.5) * 1.1;
      this.vy = -(0.9 + Math.random() * 1.6);
      this.maxL = 110 + Math.random() * 140;
      this.rot = Math.random() * Math.PI * 2;
      this.dRot = (Math.random() - 0.5) * 0.025;
      this.life = 0;
    }
    update() {
      if (this.life < 0) { this.life++; return; }
      this.life++;
      this.rot += this.dRot;
      const nx = noise2(this.x / 220, this.life / 70, noiseT + this.seed);
      this.x += this.vx + nx * 2.8;
      this.y += this.vy;
      this.vy *= 0.994;
      this.sz += 1.5;
      if (this.life >= this.maxL) this.reset();
    }
    draw() {
      if (this.life <= 0) return;
      const p = this.life / this.maxL;
      const a = Math.sin(p * Math.PI) * (this.warm ? 0.42 : 0.36);
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, this.sz);
      if (this.warm) {
        g.addColorStop(0, `rgba(210,185,148,${a})`);
        g.addColorStop(0.35, `rgba(175,150,115,${a * 0.65})`);
        g.addColorStop(0.7, `rgba(130,110,85, ${a * 0.25})`);
      } else {
        g.addColorStop(0, `rgba(185,190,205,${a})`);
        g.addColorStop(0.35, `rgba(145,150,165,${a * 0.55})`);
        g.addColorStop(0.7, `rgba(105,110,125,${a * 0.18})`);
      }
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, this.sz, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const puffs = [];
  for (let i = 0; i < 90; i++) puffs.push(new Puff(i, i * 1.8));

  let frame = 0;
  function animate() {
    smokeAnimId = requestAnimationFrame(animate);
    frame++;
    noiseT += 0.007;
    ctx.fillStyle = 'rgba(6,6,5,0.055)';
    ctx.fillRect(0, 0, W, H);
    puffs.forEach(p => { p.update(); p.draw(); });
    if (frame === 38) document.getElementById('loaderBrand').classList.add('show');
  }
  animate();

  // Use window.onload to ensure all critical assets are ready
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = document.getElementById('loader');
      if (loader) loader.classList.add('out');
      setTimeout(() => cancelAnimationFrame(smokeAnimId), 1400);
      console.log('[Animations] Loader dismissed (Window Loaded)');
    }, 600); // Aesthetic buffer
  });

  // Safety timeout
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader && !loader.classList.contains('out')) {
      loader.classList.add('out');
      setTimeout(() => cancelAnimationFrame(smokeAnimId), 1400);
      console.log('[Animations] Loader dismissed (Safety Timeout)');
    }
  }, 6000);
}

/**
 * Initialize Hero GSAP Animations
 */
export function initHeroGSAP() {
  if (typeof gsap === 'undefined') return;

  // Staggered hero title
  gsap.from('.hero-h1-line span', {
    y: 80,
    opacity: 0,
    duration: 1.1,
    stagger: 0.14,
    ease: 'power4.out',
    delay: 3.5
  });

  // Hero kicker + other elements
  gsap.from(['.hero-kicker', '.hero-rule', '.hero-issue'], {
    opacity: 0,
    y: 20,
    duration: 0.9,
    stagger: 0.1,
    ease: 'power3.out',
    delay: 3.5
  });

  // Counters
  document.querySelectorAll('.hero-stat-n').forEach(el => {
    const text = el.textContent.trim();
    const match = text.match(/(\d+)/);
    if (!match) return;
    const target = parseInt(match[1]);
    const supEl = el.querySelector('sup');
    const supHTML = supEl ? supEl.outerHTML : '';
    const obj = { val: 0 };

    const obs = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      gsap.to(obj, {
        val: target, duration: 2, ease: 'power2.out',
        onUpdate() {
          el.innerHTML = Math.round(obj.val) + (supEl ? supHTML : '');
        }
      });
    }, { threshold: 0.5 });
    obs.observe(el);
  });
}

/**
 * Initialize Parallax effects
 */
export function initParallax() {
  const bgText = document.querySelector('.hero-bg-text');
  if (!bgText) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
          bgText.style.transform = `translate(-50%, ${-50 + scrollY * 0.03}%) rotate(${-12 + scrollY * 0.008}deg) scale(${1 + scrollY * 0.0002})`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/**
 * Initialize Lenis Smooth Scroll
 */
export function initLenis() {
  if (typeof Lenis === 'undefined') return;
  const lenis = new Lenis({
    duration: 1.25,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  window._lenis = lenis;
}

/**
 * Mouse interactions (Magnetic buttons, tilt)
 */
export function initMouseInteractions() {
  document.addEventListener('mousemove', e => {
    // Magnetic buttons
    const btn = e.target.closest('.hero-cta, .nav-cta, .d-cta');
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      btn.style.setProperty('--mx', x + '%');
      btn.style.setProperty('--my', y + '%');
    }

    // Strain card tilt
    const card = e.target.closest('.strain-card');
    if (card) {
      const img = card.querySelector('.sc-img img');
      if (img) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        img.style.transform = `scale(1.08) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
      }
    }
  });

  // Reset tilt
  document.addEventListener('mouseover', e => {
    if (!e.target.closest('.strain-card')) {
      document.querySelectorAll('.sc-img img').forEach(img => { img.style.transform = ''; });
    }
  });
}
