import { $, $$ } from '../utils/dom.js';

/** Lightbox for `.lightbox-trigger` elements (dialog #lightbox). */
export function initGallery(): void {
  const lightbox = $<HTMLDialogElement>('#lightbox');
  if (!lightbox) return;
  const img = $<HTMLImageElement>('#lightboxImg', lightbox);
  const caption = $('#lightboxCaption', lightbox);
  const closeBtn = $<HTMLButtonElement>('#lightboxClose', lightbox);
  const placeholder = $<HTMLElement>('#lightboxPlaceholder', lightbox);
  const dlg: HTMLDialogElement = lightbox;
  let lastTrigger: HTMLElement | null = null;

  const lockScroll = (lock: boolean): void => {
    document.body.style.overflow = lock ? 'hidden' : '';
  };

  function open(trigger: HTMLElement): void {
    lastTrigger = trigger;
    const full = trigger.getAttribute('data-full');
    const text = trigger.getAttribute('data-caption') || '';
    if (caption) caption.textContent = text;
    if (full) {
      if (placeholder) placeholder.hidden = true;
      if (img) {
        img.hidden = false;
        img.removeAttribute('hidden');
        if (img.getAttribute('src') !== full) img.setAttribute('src', full);
        img.setAttribute('alt', text || 'Certificate preview');
      }
    } else {
      /* Placeholder state: hide image, caption acts as the large placeholder text. */
      if (img) {
        img.hidden = true;
        img.setAttribute('hidden', '');
      }
      if (placeholder) placeholder.hidden = false;
    }
    lockScroll(true);
    try {
      if (typeof dlg.showModal === 'function') {
        if (!dlg.open) dlg.showModal();
      } else {
        dlg.setAttribute('open', '');
        dlg.classList.add('open');
      }
    } catch {
      dlg.setAttribute('open', '');
      dlg.classList.add('open');
    }
    try {
      closeBtn?.focus({ preventScroll: true });
    } catch {
    }
  }

  function close(): void {
    try {
      if (typeof dlg.close === 'function' && dlg.open) dlg.close();
    } catch {
      /* fall through */
    }
    dlg.removeAttribute('open');
    dlg.classList.remove('open');
    lockScroll(false);
    try {
      lastTrigger?.focus({ preventScroll: true });
    } catch {
    }
  }

  $$<HTMLElement>('.lightbox-trigger').forEach((btn) => {
    btn.addEventListener('click', () => open(btn));
  });
  closeBtn?.addEventListener('click', close);
  dlg.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  dlg.addEventListener('close', () => lockScroll(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}
