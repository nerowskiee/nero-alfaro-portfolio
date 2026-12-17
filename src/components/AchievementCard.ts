import type { AchievementItem } from '../types/index.js';
import { escapeHtml } from '../utils/helpers.js';

export function achievementCard(a: AchievementItem): string {
  const src = `${import.meta.env.BASE_URL}images/achievements/certificate.jpg`;
  return `<article class="achievement-card reveal" data-id="${escapeHtml(a.id)}">
    <div class="achievement-media achievement-media-single">
      <button type="button" class="lightbox-trigger ph-card ph-certificate"
        data-full="${src}"
        data-caption="${escapeHtml(a.certificateLabel)}"
        aria-label="Certificate preview"
        data-en-aria="Certificate preview" data-id-aria="Pratinjau sertifikat">
        <img src="${src}" alt="${escapeHtml(a.certificateLabel)}" data-en-aria="${escapeHtml(a.certificateLabel)}" data-id-aria="${escapeHtml(a.certificateLabelId)}" loading="lazy" decoding="async">
      </button>
    </div>
    <div class="achievement-body">
      <p class="achievement-level" data-en="${escapeHtml(a.level)}" data-id="${escapeHtml(a.levelId)}">${escapeHtml(a.level)}</p>
      <h3 class="achievement-title">${escapeHtml(a.title)}</h3>
      <p class="achievement-desc" data-en="${escapeHtml(a.description)}" data-id="${escapeHtml(a.descriptionId)}">${escapeHtml(a.description)}</p>
    </div>
  </article>`;
}
