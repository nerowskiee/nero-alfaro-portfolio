import { roadmap } from '../data/profile.js';
import { escapeHtml } from '../utils/helpers.js';
import { sectionHeading } from '../components/SectionHeading.js';

export function renderVision(): string {
  const items = roadmap
    .map(
      (item) => `        <li class="roadmap-item reveal">
          <span class="roadmap-num" aria-hidden="true">${item.step}</span>
          <h3 data-en="${escapeHtml(item.title)}" data-id="${escapeHtml(item.titleId)}">${escapeHtml(item.title)}</h3>
          <p data-en="${escapeHtml(item.description)}" data-id="${escapeHtml(item.descriptionId)}">${escapeHtml(item.description)}</p>
        </li>`,
    )
    .join('\n');

  return `
  <section id="vision" class="section section-dark">
    <div class="container">
      ${sectionHeading({
        num: '08',
        title: 'Beyond Borders. Beyond Possibilities.',
        titleId: 'Melampaui Batas. Melampaui Kemungkinan.',
        sub: 'To pursue global educational opportunities, develop meaningful technological innovations, and become an individual who connects people, knowledge, and ideas across borders.',
        subId: 'Mengejar peluang pendidikan global, mengembangkan inovasi teknologi yang bermakna, dan menjadi pribadi yang menghubungkan orang, pengetahuan, dan gagasan lintas batas.',
      })}
      <p class="vision-statement reveal" data-en="Learning Today, Leading Tomorrow." data-id="Belajar Hari Ini, Memimpin Esok Hari.">Learning Today, Leading Tomorrow.</p>
      <ol class="roadmap">
${items}
      </ol>
    </div>
  </section>`;
}
