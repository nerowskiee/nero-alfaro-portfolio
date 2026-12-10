import { education } from '../data/education.js';
import { escapeHtml } from '../utils/helpers.js';
import { sectionHeading } from '../components/SectionHeading.js';

export function renderEducation(): string {
  const items = education
    .map(
      (item) => `        <li class="timeline-item reveal">
          <h3>${escapeHtml(item.institution)}</h3>
          <p data-en="${escapeHtml(item.detail)}" data-id="${escapeHtml(item.detailId)}">${escapeHtml(item.detail)}</p>
        </li>`,
    )
    .join('\n');

  return `
  <section id="education" class="section">
    <div class="container">
      ${sectionHeading({ num: '03', title: 'My Learning Journey', titleId: 'Perjalanan Belajarku' })}
      <ol class="timeline">
${items}
      </ol>
    </div>
  </section>`;
}
