import { skills } from '../data/profile.js';
import { escapeHtml } from '../utils/helpers.js';
import { sectionHeading } from '../components/SectionHeading.js';

const itemId: Record<string, string> = {
  'English Speaking': 'Berbicara bahasa Inggris',
  'Public Speaking': 'Public speaking',
  Presentation: 'Presentasi',
  'Cross-Cultural Communication': 'Komunikasi lintas budaya',
  'AI Agent Creation and Configuration': 'Pembuatan dan konfigurasi AI agent',
  'Computer Skills': 'Keterampilan komputer',
  Adaptability: 'Kemampuan beradaptasi',
  Initiative: 'Inisiatif',
  'Attention to Detail': 'Perhatian terhadap detail',
  'Continuous Learning': 'Pembelajaran berkelanjutan',
};

export function renderSkills(): string {
  const cards = skills
    .map((category) => {
      const items = category.items
        .map((item) => `            <li data-en="${escapeHtml(item)}" data-id="${escapeHtml(itemId[item] ?? item)}">${escapeHtml(item)}</li>`)
        .join('\n');
      return `        <article class="skill-card reveal">
          <h3 data-en="${escapeHtml(category.title)}" data-id="${escapeHtml(category.titleId)}">${escapeHtml(category.title)}</h3>
          <ul class="check-list">
${items}
          </ul>
        </article>`;
    })
    .join('\n');

  return `
  <section id="skills" class="section">
    <div class="container">
      ${sectionHeading({ num: '06', title: 'Abilities in Progress', titleId: 'Kemampuan yang Terus Berkembang' })}
      <div class="cards-3">
${cards}
      </div>
    </div>
  </section>`;
}
