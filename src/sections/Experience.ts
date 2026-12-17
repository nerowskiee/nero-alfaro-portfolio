import { escapeHtml } from '../utils/helpers.js';
import { sectionHeading } from '../components/SectionHeading.js';

const points = [
  { en: 'English communication in real situations', id: 'Komunikasi bahasa Inggris dalam situasi nyata' },
  { en: 'Interaction with international visitors', id: 'Interaksi dengan pengunjung internasional' },
  { en: 'Cultural exchange', id: 'Pertukaran budaya' },
  { en: 'Public speaking and explanation', id: 'Berbicara di depan umum dan menjelaskan informasi' },
  { en: 'Confidence and adaptability', id: 'Percaya diri dan kemampuan beradaptasi' },
] as const;

export function renderExperience(): string {
  const pointItems = points
    .map((point) => `          <li data-en="${escapeHtml(point.en)}" data-id="${escapeHtml(point.id)}">${escapeHtml(point.en)}</li>`)
    .join('\n');

  const photos = [
    {
      src: `${import.meta.env.BASE_URL}images/prambanan/prambanan-3.jpg`,
      caption: 'Prambanan Temple - cultural exchange experience',
      captionId: 'Candi Prambanan - pengalaman pertukaran budaya',
      alt: 'Nero Alfaro at Prambanan Temple',
      altId: 'Nero Alfaro di Candi Prambanan',
    },
    {
      src: `${import.meta.env.BASE_URL}images/prambanan/prambanan-1.jpg`,
      caption: 'Prambanan Temple - guiding international visitors',
      captionId: 'Candi Prambanan - memandu pengunjung internasional',
      alt: 'Nero Alfaro at Prambanan Temple',
      altId: 'Nero Alfaro di Candi Prambanan',
    },
    {
      src: `${import.meta.env.BASE_URL}images/prambanan/prambanan-2.jpg`,
      caption: 'Prambanan Temple - English communication in real situations',
      captionId: 'Candi Prambanan - komunikasi bahasa Inggris dalam situasi nyata',
      alt: 'Nero Alfaro at Prambanan Temple',
      altId: 'Nero Alfaro di Candi Prambanan',
    },
  ];

  const gallery = photos
    .map(
      (item) => `          <button type="button" class="lightbox-trigger gallery-photo reveal" data-full="${item.src}" data-caption="${escapeHtml(item.caption)}" aria-label="${escapeHtml(item.alt)}">
            <img src="${item.src}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async">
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
${pointItems}
          </ul>
        </div>
        <div class="gallery" aria-label="Prambanan Temple experience gallery">
${gallery}
        </div>
      </div>
    </div>
  </section>`;
}
