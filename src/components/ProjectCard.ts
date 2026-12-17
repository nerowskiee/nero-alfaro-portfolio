import type { ProjectItem } from '../types/index.js';
import { escapeHtml } from '../utils/helpers.js';
import { buttonLink } from './Button.js';

export function projectCard(p: ProjectItem): string {
  const tools = p.tools
    .map((t) => `<li class="tool-chip">${escapeHtml(t)}</li>`)
    .join('');
  const media = p.image
    ? `<div class="project-media">
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async">
    </div>`
    : `<div class="ph project-ph" aria-hidden="true">
      <span class="ph-label" data-en="${escapeHtml(p.placeholderLabel)}" data-id="${escapeHtml(p.placeholderLabelId)}">${escapeHtml(p.placeholderLabel)}</span>
    </div>`;
  return `<article class="project-card reveal" data-id="${escapeHtml(p.id)}">
    ${media}
    <div class="project-body">
      <h3 class="project-name">${escapeHtml(p.name)}</h3>
      <p class="project-desc" data-en="${escapeHtml(p.description)}" data-id="${escapeHtml(p.descriptionId)}">${escapeHtml(p.description)}</p>
      <ul class="tools">${tools}</ul>
      <div class="project-action">
        ${buttonLink({
          href: '#',
          label: 'Demo coming soon',
          labelId: 'Demo segera hadir',
          variant: 'outline',
          icon: 'external-link',
          disabledPlaceholder: true,
        })}
      </div>
    </div>
  </article>`;
}
