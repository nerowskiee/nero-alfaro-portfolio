import { profile } from '../data/profile.js';
import { escapeHtml } from '../utils/helpers.js';
import { buttonLink } from '../components/Button.js';

export function renderHero(): string {
  return `
  <section id="home" class="hero">
    <canvas id="particles" aria-hidden="true"></canvas>
    <div class="hero-inner">
      <div class="hero-copy reveal">
        <p class="hero-role" data-en="${escapeHtml(profile.identity)}" data-id="${escapeHtml(profile.identityId)}">${escapeHtml(profile.identity)}</p>
        <h1>${escapeHtml(profile.name)}</h1>
        <p class="hero-sub" data-en="${escapeHtml(profile.positioning)}" data-id="${escapeHtml(profile.positioningId)}">${escapeHtml(profile.positioning)}</p>
        <p class="hero-intro" data-en="Passionate about English communication, emerging technology, and creating meaningful opportunities through continuous learning." data-id="Bersemangat pada komunikasi bahasa Inggris, teknologi baru, dan menciptakan peluang bermakna melalui pembelajaran berkelanjutan.">Passionate about English communication, emerging technology, and creating meaningful opportunities through continuous learning.</p>
        <blockquote class="tagline" data-en="&quot;${escapeHtml(profile.tagline)}&quot;" data-id="&quot;${escapeHtml(profile.taglineId)}&quot;">&quot;${escapeHtml(profile.tagline)}&quot;</blockquote>
        <div class="hero-ctas">
          ${buttonLink({ href: '#about', label: 'Explore My Journey', labelId: 'Jelajahi Perjalananku', variant: 'gold' })}
          ${buttonLink({ href: '#achievements', label: 'View Achievements', labelId: 'Lihat Prestasi', variant: 'outline' })}
        </div>
      </div>
      <div class="hero-art reveal">
        <div class="ph" role="img" aria-label="Placeholder for an original character illustration of a young explorer and scholar in a navy and gold fantasy setting" data-en-aria="Placeholder for an original character illustration of a young explorer and scholar in a navy and gold fantasy setting" data-id-aria="Placeholder untuk ilustrasi karakter orisinal penjelajah muda dan sarjana dalam latar fantasi biru tua dan emas">
          <div class="ph-frame">
            <span class="ph-label" data-en="Character illustration. Replace with the original asset (/images/hero/hero-character.jpg)." data-id="Ilustrasi karakter. Ganti dengan aset asli (/images/hero/hero-character.jpg).">Character illustration. Replace with the original asset (/images/hero/hero-character.jpg).</span>
          </div>
        </div>
        <p class="hero-caption" data-en="${escapeHtml(profile.name)} · ${escapeHtml(profile.grade)} · ${escapeHtml(profile.school)}" data-id="${escapeHtml(profile.name)} · Kelas X · ${escapeHtml(profile.school)}">${escapeHtml(profile.name)} · ${escapeHtml(profile.grade)} · ${escapeHtml(profile.school)}</p>
      </div>
    </div>
    <a class="scroll-indicator" href="#about" aria-label="Scroll to About section" data-en-aria="Scroll to About section" data-id-aria="Gulir ke bagian Tentang"><span aria-hidden="true"></span><span data-en="Scroll" data-id="Gulir">Scroll</span></a>
  </section>`;
}
