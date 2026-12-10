import type { Lang } from '../types/index.js';
import { $, $$ } from '../utils/dom.js';

const STORAGE_KEY = 'nero-lang';

/** EN/ID toggle over `[data-en]` / `[data-id]` elements (+ localStorage). */
export function initLanguage(): void {
  const btnEn = $<HTMLButtonElement>('#langEn');
  const btnId = $<HTMLButtonElement>('#langId');
  const btns: HTMLButtonElement[] = [btnEn, btnId].filter(
    (b): b is HTMLButtonElement => Boolean(b),
  );

  function applyLang(lang: Lang): void {
    document.documentElement.lang = lang;
    const attr = lang === 'id' ? 'data-id' : 'data-en';
    /* Require both translation attributes so identity hooks like data-item-id
       and any future single-attribute data-id usage are never overwritten. */
    $$(`[data-en][data-id][${attr}]`).forEach((el) => {
      const val = el.getAttribute(attr);
      if (val !== null) el.textContent = val;
    });
    const ariaAttr = lang === 'id' ? 'data-id-aria' : 'data-en-aria';
    $$(`[data-en-aria][data-id-aria][${ariaAttr}]`).forEach((el) => {
      const val = el.getAttribute(ariaAttr);
      if (val !== null) el.setAttribute('aria-label', val);
    });
    btns.forEach((btn) => {
      const active =
        btn.getAttribute('data-lang') === lang ||
        (lang === 'en' && btn.id === 'langEn') ||
        (lang === 'id' && btn.id === 'langId');
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang') === 'id' || btn.id === 'langId' ? 'id' : 'en';
      applyLang(lang as Lang);
    });
  });

  let saved: Lang = 'en';
  try {
    saved = window.localStorage.getItem(STORAGE_KEY) === 'id' ? 'id' : 'en';
  } catch {
    /* default en */
  }
  applyLang(saved);
}
