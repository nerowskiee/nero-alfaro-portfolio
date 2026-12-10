import { experiencePoints } from '../data/profile.js';
import { escapeHtml } from '../utils/helpers.js';
import { sectionHeading } from '../components/SectionHeading.js';

const galleryItems = [
  {
    caption: 'Prambanan Temple photo placeholder',
    label: 'Prambanan Temple photo. Replace with the original file (/images/prambanan/prambanan-1.jpg).',
    labelId: 'Foto Candi Prambanan. Ganti dengan file asli (/images/prambanan/prambanan-1.jpg).',
    aria: 'Preview Prambanan Temple photo placeholder',
  },
  {
    caption: 'Prambanan Temple documentation placeholder',
    label: 'Prambanan Temple documentation. Replace with the original file (/images/prambanan/prambanan-2.jpg).',
    labelId: 'Dokumentasi Candi Prambanan. Ganti dengan file asli (/images/prambanan/prambanan-2.jpg).',
    aria: 'Preview Prambanan Temple documentation placeholder',
  },
  {
    caption: 'Prambanan historical illustration placeholder',
    label: 'Prambanan historical illustration. Replace with the original file (/images/prambanan/prambanan-illustration.jpg).',
    labelId: 'Ilustrasi sejarah Prambanan. Ganti dengan file asli (/images/prambanan/prambanan-illustration.jpg).',
    aria: 'Preview Prambanan historical illustration placeholder',
  },
];

export function renderExperience(): string {
  const points = experiencePoints
    .map((point) => `              <li data-en="${escapeHtml(point.title)}" data-id="${escapeHtml(point.titleId)}">${escapeHtml(point.title)}</li>`)
    .join('\n');

  const gallery = galleryItems
    .map(
      (item) => `          <button type="button" class="lightbox-trigger ph-card reveal" data-caption="${escapeHtml(item.caption)}" aria-label="${escapeHtml(item.aria)}">
            <span class="ph"><span class="ph-frame"><span class="ph-label" data-en="${escapeHtml(item.label)}" data-id="${escapeHtml(item.labelId)}">${escapeHtml(item.label)}</span></span></span>
          </button>`,
    )
    .join('\n');

  return `
  <section id="experience" class="section">
    <div class="container">
      ${sectionHeading({ num: '05', title: 'Beyond Language, Connecting Cultures.', titleId: 'Melampaui Bahasa, Menghubungkan Budaya.' })}
      <div class="experience-grid">
        <div class="experience-story reveal">
          <h3 class="experience-label" data-en="English-speaking tour guide at Prambanan Temple" data-id="Pemandu wisata berbahasa Inggris di Candi Prambanan">English-speaking tour guide at Prambanan Temple</h3>
          <blockquote class="lead-quote" data-en="&quot;An experience that transformed English from a subject I studied into a skill I could use in real-world interactions.&quot;" data-id="&quot;Pengalaman yang mengubah bahasa Inggris dari pelajaran yang saya pelajari menjadi keterampilan yang bisa saya gunakan dalam interaksi nyata.&quot;">&quot;An experience that transformed English from a subject I studied into a skill I could use in real-world interactions.&quot;</blockquote>
          <p data-en="I guided international visitors at Prambanan Temple in English." data-id="Saya memandu pengunjung internasional di Candi Prambanan dalam bahasa Inggris.">I guided international visitors at Prambanan Temple in English.</p>
          <ul class="check-list">
${points}
          </ul>
        </div>
        <div class="gallery">
${gallery}
        </div>
      </div>
    </div>
  </section>`;
}
