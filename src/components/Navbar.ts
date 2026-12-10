const LINKS: ReadonlyArray<{ href: string; en: string; id: string }> = [
  { href: '#home', en: 'Home', id: 'Beranda' },
  { href: '#about', en: 'About', id: 'Tentang' },
  { href: '#education', en: 'Education', id: 'Pendidikan' },
  { href: '#achievements', en: 'Achievements', id: 'Pencapaian' },
  { href: '#experience', en: 'Experience', id: 'Pengalaman' },
  { href: '#skills', en: 'Skills', id: 'Keterampilan' },
  { href: '#technology', en: 'Technology', id: 'Teknologi' },
  { href: '#vision', en: 'Vision', id: 'Visi' },
  { href: '#contact', en: 'Contact', id: 'Kontak' },
];

function links(): string {
  return LINKS.map(
    (l) =>
      `<a class="nav-link" href="${l.href}" data-en="${l.en}" data-id="${l.id}">${l.en}</a>`,
  ).join('\n        ');
}

export function navbar(): string {
  return `<header class="site-header">
    <div id="scrollProgress" aria-hidden="true"></div>
    <div class="header-inner">
      <a class="logo" href="#home">NERO<span class="logo-accent">ALFARO</span></a>
      <nav class="nav-links" aria-label="Primary">
        ${links()}
      </nav>
      <div class="header-actions">
        <div class="lang-switch" role="group" aria-label="Language">
          <button type="button" id="langEn" class="lang-btn" data-lang="en" aria-pressed="true">EN</button>
          <button type="button" id="langId" class="lang-btn" data-lang="id" aria-pressed="false">ID</button>
        </div>
        <button type="button" id="menuBtn" class="menu-btn" aria-expanded="false" aria-controls="mobileNav" aria-label="Menu">
          <i data-lucide="menu" aria-hidden="true"></i>
        </button>
      </div>
    </div>
    <nav id="mobileNav" class="mobile-nav" aria-label="Mobile">
        ${links()}
    </nav>
  </header>`;
}
