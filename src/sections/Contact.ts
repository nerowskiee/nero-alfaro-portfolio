import { sectionHeading } from '../components/SectionHeading.js';
import { buttonLink } from '../components/Button.js';

const channels = [
  { name: 'Email', aria: 'Email placeholder' },
  { name: 'Instagram', aria: 'Instagram placeholder' },
  { name: 'LinkedIn', aria: 'LinkedIn placeholder' },
];

export function renderContact(): string {
  const cards = channels
    .map(
      (channel) => `        <a class="contact-card" href="#" aria-label="${channel.aria}" aria-disabled="true" tabindex="-1">
          <h3>${channel.name}</h3>
          <p data-en="Placeholder — coming soon" data-id="Placeholder — segera hadir">Placeholder — coming soon</p>
        </a>`,
    )
    .join('\n');

  return `
  <section id="contact" class="section section-closing">
    <div class="container">
      ${sectionHeading({ num: '09', title: 'Every Journey Begins With Curiosity.', titleId: 'Setiap Perjalanan Dimulai dari Rasa Ingin Tahu.' })}
      <div class="experience-story reveal">
        <p data-en="Thank you for exploring my journey. I believe that the future belongs to those who never stop learning, thinking, and creating." data-id="Terima kasih sudah menjelajahi perjalananku. Saya percaya masa depan milik mereka yang tidak pernah berhenti belajar, berpikir, dan berkarya.">Thank you for exploring my journey. I believe that the future belongs to those who never stop learning, thinking, and creating.</p>
      </div>
      <div class="cards-3 contact-cards reveal">
${cards}
      </div>
      <div class="reveal">
        ${buttonLink({ href: '#', label: 'Email placeholder', labelId: 'Placeholder email', variant: 'gold', disabledPlaceholder: true })}
      </div>
    </div>
  </section>`;
}
