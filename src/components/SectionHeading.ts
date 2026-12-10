import { escapeHtml } from '../utils/helpers.js';

export interface SectionHeadingOptions {
  num: string;
  title: string;
  titleId: string;
  sub?: string;
  subId?: string;
}

export function sectionHeading(o: SectionHeadingOptions): string {
  const sub = o.sub
    ? `<p class="section-sub"${o.subId ? ` data-en="${escapeHtml(o.sub)}" data-id="${escapeHtml(o.subId)}"` : ''}>${escapeHtml(o.sub)}</p>`
    : '';
  return `<div class="section-heading">
    <span class="section-num" aria-hidden="true">${escapeHtml(o.num)}</span>
    <span class="section-rule" aria-hidden="true"></span>
    <h2 class="section-title" data-en="${escapeHtml(o.title)}" data-id="${escapeHtml(o.titleId)}">${escapeHtml(o.title)}</h2>
    ${sub}
  </div>`;
}
