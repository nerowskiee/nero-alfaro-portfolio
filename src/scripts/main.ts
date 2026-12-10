import '../styles/main.css';
import {
  createIcons,
  Menu,
  X,
  ArrowUp,
  Award,
  Medal,
  Image,
  ExternalLink,
} from 'lucide';
import { navbar } from '../components/Navbar.js';
import { footer } from '../components/Footer.js';
import { renderHero } from '../sections/Hero.js';
import { renderAbout } from '../sections/About.js';
import { renderEducation } from '../sections/Education.js';
import { renderAchievements } from '../sections/Achievements.js';
import { renderExperience } from '../sections/Experience.js';
import { renderSkills } from '../sections/Skills.js';
import { renderTechnology } from '../sections/Technology.js';
import { renderVision } from '../sections/Vision.js';
import { renderContact } from '../sections/Contact.js';
import { initNavigation } from './navigation.js';
import { initAnimation } from './animation.js';
import { initGallery } from './gallery.js';
import { initLanguage } from './language.js';
import { $, $$ } from '../utils/dom.js';

const LIGHTBOX_MARKUP = `<dialog id="lightbox" class="lightbox" aria-label="Image preview">
  <button type="button" id="lightboxClose" class="lightbox-close" aria-label="Close preview">
    <i data-lucide="x" aria-hidden="true"></i>
  </button>
  <figure class="lightbox-figure">
    <img id="lightboxImg" class="lightbox-img" alt="" hidden>
    <div id="lightboxPlaceholder" class="lightbox-placeholder" hidden>
      <i data-lucide="image" aria-hidden="true"></i>
    </div>
    <figcaption id="lightboxCaption" class="lightbox-caption"></figcaption>
  </figure>
</dialog>`;

const BACK_TO_TOP_MARKUP =
  '<button type="button" id="backToTop" class="back-to-top" aria-label="Back to top">' +
  '<i data-lucide="arrow-up" aria-hidden="true"></i></button>';

/* Footer year: fill only when empty (respect a hardcoded year). */
function initFooterYear(): void {
  $$('[data-year]').forEach((el) => {
    if (!el.textContent?.trim()) el.textContent = String(new Date().getFullYear());
  });
}

function render(): void {
  const headerMount = $('#site-header');
  if (headerMount) headerMount.innerHTML = navbar();

  const app = $('#app');
  if (app) {
    app.innerHTML = [
      renderHero(),
      renderAbout(),
      renderEducation(),
      renderAchievements(),
      renderExperience(),
      renderSkills(),
      renderTechnology(),
      renderVision(),
      renderContact(),
    ].join('\n');
  }

  const footerMount = $('#site-footer');
  if (footerMount) footerMount.innerHTML = footer();

  document.body.insertAdjacentHTML('beforeend', LIGHTBOX_MARKUP);
  document.body.insertAdjacentHTML('beforeend', BACK_TO_TOP_MARKUP);
}

function safe(name: string, fn: () => void): void {
  try {
    fn();
  } catch (err) {
    console.error(`[init:${name}]`, err);
  }
}

render();
safe('icons', () =>
  createIcons({ icons: { Menu, X, ArrowUp, Award, Medal, Image, ExternalLink } }),
);
safe('footerYear', initFooterYear);
safe('language', initLanguage);
safe('navigation', initNavigation);
safe('animation', initAnimation);
safe('gallery', initGallery);
