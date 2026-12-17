import type { AchievementItem } from '../types/index.js';
import { escapeHtml } from '../utils/helpers.js';

export function achievementCard(a: AchievementItem): string {
  const src = `${import.meta.env.BASE_URL}images/achievements/certificate.pdf`;
  return `<article class="achievement-card reveal" data-id="${escapeHtml(a.id)}">
    <div class="achievement-media achievement-media-single">
      <div class="certificate-pdf">
        <iframe src="${src}" title="${escapeHtml(a.certificateLabel)}" loading="lazy"></iframe>
      </div>
      <a class="btn btn-ghost certificate-open" href="${src}" target="_blank" rel="noopener" data-en="Open certificate (PDF)" data-id="Buka piagam (PDF)">Open certificate (PDF)</a>
    </div>
    <div class="achievement-body">
      <p class="achievement-level" data-en="${escapeHtml(a.level)}" data-id="${escapeHtml(a.levelId)}">${escapeHtml(a.level)}</p>
      <h3 class="achievement-title">${escapeHtml(a.title)}</h3>
      <p class="achievement-desc" data-en="${escapeHtml(a.description)}" data-id="${escapeHtml(a.descriptionId)}">${escapeHtml(a.description)}</p>
    </div>
  </article>`;
}
