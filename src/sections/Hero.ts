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
        <div class="hero-name-row">
          <h1>${escapeHtml(profile.name)}</h1>
          <figure class="hero-name-photo">
            <img src="${import.meta.env.BASE_URL}images/profile/profile.jpg" alt="Nero Alfaro" width="160" height="200" loading="eager" decoding="async">
          </figure>
        </div>
        <p class="hero-sub" data-en="${escapeHtml(profile.positioning)}" data-id="${escapeHtml(profile.positioningId)}">${escapeHtml(profile.positioning)}</p>
        <p class="hero-intro" data-en="Passionate about English communication, emerging technology, and creating meaningful opportunities through continuous learning." data-id="Bersemangat pada komunikasi bahasa Inggris, teknologi baru, dan menciptakan peluang bermakna melalui pembelajaran berkelanjutan.">Passionate about English communication, emerging technology, and creating meaningful opportunities through continuous learning.</p>
        <blockquote class="tagline" data-en="&quot;${escapeHtml(profile.tagline)}&quot;" data-id="&quot;${escapeHtml(profile.taglineId)}&quot;">&quot;${escapeHtml(profile.tagline)}&quot;</blockquote>
        <div class="hero-ctas">
          ${buttonLink({ href: '#about', label: 'Explore My Journey', labelId: 'Jelajahi Perjalananku', variant: 'gold' })}
          ${buttonLink({ href: '#achievements', label: 'View Achievements', labelId: 'Lihat Prestasi', variant: 'outline' })}
        </div>
      </div>
      <div class="hero-art reveal">
        <figure class="hero-visual">
          <img src="${import.meta.env.BASE_URL}images/hero/hero-illustration.svg" alt="Original fantasy illustration showing a young explorer under a night sky with constellations, mountains, and golden light" data-en-aria="Original fantasy illustration showing a young explorer under a night sky with constellations, mountains, and golden light" data-id-aria="Ilustrasi fantasi orisinal yang menampilkan penjelajah muda di bawah langit malam dengan rasi bintang, pegunungan, dan cahaya emas" width="900" height="1200" loading="eager" fetchpriority="high" decoding="async">
        </figure>
        <p class="hero-caption" data-en="${escapeHtml(profile.name)} ? ${escapeHtml(profile.grade)} ? ${escapeHtml(profile.school)}" data-id="${escapeHtml(profile.name)} ? Kelas X ? ${escapeHtml(profile.school)}">${escapeHtml(profile.name)} ? ${escapeHtml(profile.grade)} ? ${escapeHtml(profile.school)}</p>
      </div>      </div>
    </div>
    <a class="scroll-indicator" href="#about" aria-label="Scroll to About section" data-en-aria="Scroll to About section" data-id-aria="Gulir ke bagian Tentang"><span aria-hidden="true"></span><span data-en="Scroll" data-id="Gulir">Scroll</span></a>
  </section>`;
}
