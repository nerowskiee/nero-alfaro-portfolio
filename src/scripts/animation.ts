import { $, $$ } from '../utils/dom.js';
import { prefersReducedMotion } from '../utils/helpers.js';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  tw: number;
}

/** Reveal-on-scroll, hero particles, hero parallax. Respects reduced motion. */
export function initAnimation(): void {
  const reduced = prefersReducedMotion();

  /* Reveal */
  const revealEls = $$('.reveal');
  if (revealEls.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('visible'));
    } else {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('visible');
              obs.unobserve(en.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
      );
      revealEls.forEach((el) => obs.observe(el));
      /* Safety net: anything already in viewport that IO missed becomes visible. */
      window.setTimeout(() => {
        revealEls.forEach((el) => {
          if (el.classList.contains('visible')) return;
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) {
            el.classList.add('visible');
            obs.unobserve(el);
          }
        });
      }, 1200);
    }
  }

  /* Hero parallax (subtle, rAF-throttled, disabled for reduced motion) */
  const heroArt = $<HTMLElement>('.hero-art');
  if (heroArt && !reduced) {
    const heroArtEl: HTMLElement = heroArt;
    let ticking = false;
    function onScroll(): void {
      ticking = false;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      if (y < window.innerHeight * 1.5) {
        heroArtEl.style.transform = `translateY(${Math.round(y * 0.08)}px)`;
      }
    }
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(onScroll);
        }
      },
      { passive: true },
    );
  }

  /* Hero gold particles (max ~70; paused when tab hidden; off if reduced) */
  const canvas = $<HTMLCanvasElement>('#particles');
  if (!canvas || !canvas.getContext || reduced) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const cvs: HTMLCanvasElement = canvas;
  const gtx: CanvasRenderingContext2D = ctx;
  let particles: Particle[] = [];
  let rafId: number | null = null;
  let running = true;

  function particleCount(w: number, h: number): number {
    return Math.min(70, Math.max(20, Math.round((w * h) / 22000)));
  }
  function resizeCanvas(): { w: number; h: number } {
    const parent = cvs.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cvs.width = Math.max(1, Math.round(w * dpr));
    cvs.height = Math.max(1, Math.round(h * dpr));
    cvs.style.width = `${w}px`;
    cvs.style.height = `${h}px`;
    gtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }
  function seed(w: number, h: number): void {
    particles = Array.from({ length: particleCount(w, h) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(0.08 + Math.random() * 0.3),
      a: 0.25 + Math.random() * 0.55,
      tw: Math.random() * Math.PI * 2,
    }));
  }
  function loop(): void {
    if (!running) {
      rafId = null;
      return;
    }
    const w = cvs.clientWidth || cvs.width;
    const h = cvs.clientHeight || cvs.height;
    gtx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.tw += 0.02;
      if (p.y < -4) {
        p.y = h + 4;
        p.x = Math.random() * w;
      }
      if (p.x < -4) p.x = w + 4;
      else if (p.x > w + 4) p.x = -4;
      const alpha = p.a * (0.75 + 0.25 * Math.sin(p.tw));
      gtx.beginPath();
      gtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      gtx.fillStyle = `rgba(214, 183, 119, ${alpha.toFixed(3)})`;
      gtx.fill();
    });
    rafId = window.requestAnimationFrame(loop);
  }
  function start(): void {
    if (!running || rafId !== null) return;
    rafId = window.requestAnimationFrame(loop);
  }
  function stop(): void {
    running = false;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  const size = resizeCanvas();
  seed(size.w, size.h);
  start();

  let resizeTimer: ReturnType<typeof setTimeout> | null = null;
  window.addEventListener(
    'resize',
    () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const s = resizeCanvas();
        seed(s.w, s.h);
      }, 150);
    },
    { passive: true },
  );
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else {
      running = true;
      start();
    }
  });
}
