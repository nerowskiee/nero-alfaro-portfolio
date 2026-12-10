import { projects } from '../data/projects.js';
import { sectionHeading } from '../components/SectionHeading.js';
import { projectCard } from '../components/ProjectCard.js';

export function renderTechnology(): string {
  const cards = projects.map((project) => projectCard(project)).join('\n');

  return `
  <section id="technology" class="section">
    <div class="container">
      ${sectionHeading({
        num: '07',
        title: 'Exploring the Future of Technology.',
        titleId: 'Menjelajahi Masa Depan Teknologi.',
        sub: 'Areas I explore through AI agents, AI workflows, digital creativity, and computer technology. Project documentation will be added as work is completed and documented.',
        subId: 'Bidang yang saya jelajahi melalui AI agent, alur kerja AI, kreativitas digital, dan teknologi komputer. Dokumentasi proyek akan ditambahkan setelah karya selesai dan terdokumentasi.',
      })}
      <div class="cards-3">
${cards}
      </div>
    </div>
  </section>`;
}
