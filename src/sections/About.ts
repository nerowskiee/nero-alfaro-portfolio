import { profile } from '../data/profile.js';
import { escapeHtml } from '../utils/helpers.js';
import { sectionHeading } from '../components/SectionHeading.js';

export function renderAbout(): string {
  const paragraphs = profile.about.en
    .map((text, index) => `            <p data-en="${escapeHtml(text)}" data-id="${escapeHtml(profile.about.id[index] ?? text)}">${escapeHtml(text)}</p>`)
    .join('\n');

  return `
  <section id="about" class="section">
    <div class="container">
      ${sectionHeading({ num: '02', title: 'Driven by Curiosity, Connected by Communication.', titleId: 'Didorong oleh Rasa Ingin Tahu, Terhubung melalui Komunikasi.' })}
      <div class="about-grid">
        <figure class="ph ph-portrait profile-photo reveal">
          <img src="${import.meta.env.BASE_URL}images/profile/profile.jpg" alt="Nero Alfaro" data-en-aria="Portrait of Nero Alfaro" data-id-aria="Foto profil Nero Alfaro" width="720" height="960" loading="lazy" decoding="async">
        </figure>
        <div class="card bio-card reveal">
${paragraphs}
        </div>
        <ul class="profile-summary reveal">
          <li><span data-en="Education" data-id="Pendidikan">Education</span>: ${escapeHtml(profile.school)} (${escapeHtml(profile.grade)})</li>
          <li><span data-en="Highlight" data-id="Sorotan">Highlight</span>: <span data-en="Gold Medal, English Puskasnas National Level" data-id="Medali Emas, English Puskasnas Tingkat Nasional">Gold Medal, English Puskasnas National Level</span></li>
          <li><span data-en="Experience" data-id="Pengalaman">Experience</span>: <span data-en="English-speaking tour guide at Prambanan Temple" data-id="Pemandu wisata berbahasa Inggris di Candi Prambanan">English-speaking tour guide at Prambanan Temple</span></li>
          <li><span data-en="Tools explored" data-id="Alat yang dijelajahi">Tools explored</span>: Canva, CapCut, <span data-en="AI agent creation" data-id="pembuatan AI agent">AI agent creation</span></li>
        </ul>
      </div>
    </div>
  </section>`;
}
