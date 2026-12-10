import type { AchievementItem } from '../types/index.js';
import { escapeHtml } from '../utils/helpers.js';

export function achievementCard(a: AchievementItem): string {
  return `<article class="achievement-card reveal" data-item-id="${escapeHtml(a.id)}">
    <div class="achievement-media">
      <button type="button" class="lightbox-trigger ph-card ph-certificate"
        data-caption="${escapeHtml(a.certificateLabel)}"
        aria-label="Certificate preview"
        data-en-aria="Certificate preview" data-id-aria="Pratinjau sertifikat">
        <i data-lucide="award" aria-hidden="true"></i>
        <span class="ph-label" data-en="${escapeHtml(a.certificateLabel)}" data-id="${escapeHtml(a.certificateLabelId)}">${escapeHtml(a.certificateLabel)}</span>
      </button>
      <button type="button" class="lightbox-trigger ph-card ph-medal"
        data-caption="${escapeHtml(a.medalLabel)}"
        aria-label="Medal preview"
        data-en-aria="Medal preview" data-id-aria="Pratinjau medali">
        <i data-lucide="medal" aria-hidden="true"></i>
        <span class="ph-label" data-en="${escapeHtml(a.medalLabel)}" data-id="${escapeHtml(a.medalLabelId)}">${escapeHtml(a.medalLabel)}</span>
      </button>
    </div>
    <div class="achievement-body">
      <p class="achievement-level" data-en="${escapeHtml(a.level)}" data-id="${escapeHtml(a.levelId)}">${escapeHtml(a.level)}</p>
      <h3 class="achievement-title">${escapeHtml(a.title)}</h3>
      <p class="achievement-desc" data-en="${escapeHtml(a.description)}" data-id="${escapeHtml(a.descriptionId)}">${escapeHtml(a.description)}</p>
    </div>
  </article>`;
}
