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
        <div class="ph ph-portrait reveal" role="img" aria-label="Placeholder for Nero Alfaro profile portrait" data-en-aria="Placeholder for Nero Alfaro profile portrait" data-id-aria="Placeholder untuk foto profil Nero Alfaro">
          <div class="ph-frame">
            <span class="ph-label" data-en="Profile portrait. Replace with the original photo (/images/profile/profile.jpg)." data-id="Foto profil. Ganti dengan foto asli (/images/profile/profile.jpg).">Profile portrait. Replace with the original photo (/images/profile/profile.jpg).</span>
          </div>
        </div>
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
