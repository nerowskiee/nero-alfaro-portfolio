import { $, $$ } from '../utils/dom.js';
import { prefersReducedMotion } from '../utils/helpers.js';

/** Scroll progress, back-to-top, mobile menu, active-section tracking. */
export function initNavigation(): void {
  const menuBtn = $<HTMLButtonElement>('#menuBtn');
  const mobileNav = $('#mobileNav');
  const progress = $<HTMLElement>('#scrollProgress');
  const backToTop = $<HTMLButtonElement>('#backToTop');
  const reduced = prefersReducedMotion();

  /* Mobile menu */
  function setMenu(open: boolean): void {
    if (!menuBtn || !mobileNav) return;
    mobileNav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  if (menuBtn && mobileNav) {
    setMenu(false);
    menuBtn.addEventListener('click', () => {
      setMenu(!mobileNav.classList.contains('open'));
    });
    $$<HTMLAnchorElement>('a[href^="#"]', mobileNav).forEach((a) => {
      a.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) setMenu(false);
    });
  }

  /* Scroll-driven UI (single rAF-throttled handler) */
  let ticking = false;
  function onScrollFrame(): void {
    ticking = false;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      progress.style.width = `${pct}%`;
    }
    if (backToTop) backToTop.classList.toggle('show', y > 600);
  }
  function requestUpdate(): void {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  onScrollFrame();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* Active nav link via IntersectionObserver */
  const navLinks = $$<HTMLAnchorElement>('.nav-link[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    const byId = new Map<string, HTMLAnchorElement[]>();
    navLinks.forEach((a) => {
      const id = a.getAttribute('href')?.slice(1);
      if (!id) return;
      const list = byId.get(id) ?? [];
      list.push(a);
      byId.set(id, list);
    });
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            navLinks.forEach((a) => a.classList.remove('active'));
            (byId.get(en.target.id) ?? []).forEach((a) => a.classList.add('active'));
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    $$<HTMLElement>('section[id]').forEach((s) => obs.observe(s));
  }
}
