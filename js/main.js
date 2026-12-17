/* Nero Alfaro portfolio — interactions. No external dependencies. */
(function () {
  'use strict';

  var reducedMotion = false;
  try {
    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) { /* default false */ }

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else { fn(); }
  }

  onReady(function () {

    /* ---------- Footer year ---------- */
    try {
      document.querySelectorAll('[data-year]').forEach(function (el) {
        if (!el.textContent || !el.textContent.trim()) {
          el.textContent = String(new Date().getFullYear());
        }
      });
    } catch (e) { /* skip */ }

    /* ---------- Mobile nav ---------- */
    var menuBtn = document.getElementById('menuBtn');
    var mobileNav = document.getElementById('mobileNav');
    function setMenu(open) {
      if (!menuBtn || !mobileNav) return;
      mobileNav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    if (menuBtn && mobileNav) {
      setMenu(false);
      menuBtn.addEventListener('click', function () {
        setMenu(!mobileNav.classList.contains('open'));
      });
      mobileNav.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function () { setMenu(false); });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileNav.classList.contains('open')) setMenu(false);
      });
    }

    /* ---------- Scroll: progress, back-to-top, hero parallax ---------- */
    var progress = document.getElementById('scrollProgress');
    var backToTop = document.getElementById('backToTop');
    var heroArt = document.querySelector('.hero-art');
    var ticking = false;

    function onScrollFrame() {
      ticking = false;
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      /* progress */
      if (progress) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
        progress.style.width = pct + '%';
      }
      /* back to top */
      if (backToTop) backToTop.classList.toggle('show', y > 600);
      /* gentle parallax (small translateY, hero only while near top) */
      if (heroArt && !reducedMotion) {
        if (y < window.innerHeight * 1.5) {
          heroArt.style.transform = 'translateY(' + Math.round(y * 0.08) + 'px)';
        }
      }
    }
    function requestScrollUpdate() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScrollFrame); }
    }
    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate, { passive: true });
    onScrollFrame();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }

    /* ---------- Active nav (IntersectionObserver) ---------- */
    var navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    if (navLinks.length && 'IntersectionObserver' in window) {
      var byId = {};
      navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = byId[a.getAttribute('href').slice(1)] || []; byId[a.getAttribute('href').slice(1)].push(a); });
      var sectionObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            navLinks.forEach(function (a) { a.classList.remove('active'); });
            (byId[en.target.id] || []).forEach(function (a) { a.classList.add('active'); });
          }
        });
      }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
      document.querySelectorAll('section[id]').forEach(function (s) { sectionObs.observe(s); });
    }

    /* ---------- Reveal on scroll ---------- */
    var revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length) {
      if (reducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach(function (el) { el.classList.add('visible'); });
      } else {
        var revealObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              en.target.classList.add('visible');
              revealObs.unobserve(en.target);
            }
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
        revealEls.forEach(function (el) { revealObs.observe(el); });
      }
    }

    /* ---------- Language toggle (EN / ID) ---------- */
    var langBtns = [document.getElementById('langEn'), document.getElementById('langId')].filter(Boolean);
    function applyLang(lang) {
      if (lang !== 'id') lang = 'en';
      document.documentElement.lang = lang;
      var attr = lang === 'id' ? 'data-id' : 'data-en';
      document.querySelectorAll('[' + attr + ']').forEach(function (el) {
        var val = el.getAttribute(attr);
        if (val !== null) el.textContent = val;
      });
      langBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-lang') === lang ||
          (lang === 'en' && btn.id === 'langEn') || (lang === 'id' && btn.id === 'langId');
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      try { window.localStorage.setItem('nero-lang', lang); } catch (e) { /* ignore */ }
    }
    langBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang') || (btn.id === 'langId' ? 'id' : 'en'));
      });
    });
    var savedLang = 'en';
    try { savedLang = window.localStorage.getItem('nero-lang') || 'en'; } catch (e) { /* ignore */ }
    applyLang(savedLang);

    /* ---------- Lightbox ---------- */
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    var lightboxCaption = document.getElementById('lightboxCaption');
    var lightboxClose = document.getElementById('lightboxClose');
    var lightboxPlaceholder = document.getElementById('lightboxPlaceholder');
    var lastTrigger = null;

    function lockScroll(lock) {
      document.body.style.overflow = lock ? 'hidden' : '';
    }
    function openLightbox(trigger) {
      if (!lightbox) return;
      lastTrigger = trigger;
      var full = trigger.getAttribute('data-full');
      var caption = trigger.getAttribute('data-caption') || '';
      if (lightboxCaption) lightboxCaption.textContent = caption;
      if (full) {
        if (lightboxPlaceholder) lightboxPlaceholder.hidden = true;
        if (lightboxImg) {
          lightboxImg.hidden = false;
          lightboxImg.removeAttribute('hidden');
          if (lightboxImg.getAttribute('src') !== full) lightboxImg.setAttribute('src', full);
          lightboxImg.setAttribute('alt', caption || 'Certificate preview');
        }
      } else {
        /* Placeholder state: hide image, show caption as the large placeholder text */
        if (lightboxImg) { lightboxImg.hidden = true; lightboxImg.setAttribute('hidden', ''); }
        if (lightboxPlaceholder) lightboxPlaceholder.hidden = false;
      }
      lockScroll(true);
      try {
        if (typeof lightbox.showModal === 'function') {
          if (!lightbox.open) lightbox.showModal();
        } else {
          lightbox.setAttribute('open', '');
          lightbox.classList.add('open');
        }
      } catch (e) {
        lightbox.setAttribute('open', '');
        lightbox.classList.add('open');
      }
      if (lightboxClose) { try { lightboxClose.focus({ preventScroll: true }); } catch (e) {} }
    }
    function closeLightbox() {
      if (!lightbox) return;
      try {
        if (typeof lightbox.close === 'function' && lightbox.open) lightbox.close();
      } catch (e) { /* fall through */ }
      lightbox.removeAttribute('open');
      lightbox.classList.remove('open');
      lockScroll(false);
      if (lastTrigger) { try { lastTrigger.focus({ preventScroll: true }); } catch (e) {} }
    }
    if (lightbox) {
      document.querySelectorAll('.lightbox-trigger').forEach(function (btn) {
        btn.addEventListener('click', function () { openLightbox(btn); });
      });
      if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
      /* Backdrop click: click lands on the dialog element itself */
      lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
      lightbox.addEventListener('close', function () { lockScroll(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeLightbox();
      });
    }

    /* ---------- Hero particles (gold, gentle) ---------- */
    var canvas = document.getElementById('particles');
    if (canvas && canvas.getContext && !reducedMotion) {
      var ctx = canvas.getContext('2d');
      var particles = [];
      var rafId = null;
      var running = true;

      function resizeCanvas() {
        var parent = canvas.parentElement;
        var w = parent ? parent.clientWidth : window.innerWidth;
        var h = parent ? parent.clientHeight : window.innerHeight;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.round(w * dpr));
        canvas.height = Math.max(1, Math.round(h * dpr));
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { w: w, h: h };
      }
      function seed(count, w, h) {
        particles = [];
        for (var i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 0.6 + Math.random() * 1.8,
            vx: (Math.random() - 0.5) * 0.18,
            vy: -(0.08 + Math.random() * 0.3),
            a: 0.25 + Math.random() * 0.55,
            tw: Math.random() * Math.PI * 2
          });
        }
      }
      function drawFrame(w, h) {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(function (p) {
          p.x += p.vx; p.y += p.vy; p.tw += 0.02;
          if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
          if (p.x < -4) p.x = w + 4; else if (p.x > w + 4) p.x = -4;
          var alpha = p.a * (0.75 + 0.25 * Math.sin(p.tw));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(214, 183, 119,' + alpha.toFixed(3) + ')';
          ctx.fill();
        });
      }
      function loop() {
        if (!running) { rafId = null; return; }
        var w = canvas.clientWidth || canvas.width;
        var h = canvas.clientHeight || canvas.height;
        drawFrame(w, h);
        rafId = window.requestAnimationFrame(loop);
      }
      function start() {
        if (!running || rafId !== null) return;
        rafId = window.requestAnimationFrame(loop);
      }
      function stop() {
        running = false;
        if (rafId !== null) { window.cancelAnimationFrame(rafId); rafId = null; }
      }

      var size = resizeCanvas();
      seed(Math.min(70, Math.max(20, Math.round((size.w * size.h) / 22000))), size.w, size.h);
      start();

      var resizeTimer = null;
      window.addEventListener('resize', function () {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          var s = resizeCanvas();
          seed(Math.min(70, Math.max(20, Math.round((s.w * s.h) / 22000))), s.w, s.h);
        }, 150);
      }, { passive: true });

      document.addEventListener('visibilitychange', function () {
        if (document.hidden) { stop(); }
        else { running = true; start(); }
      });
    }
  });
})();
