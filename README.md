# Nero Alfaro — Personal Portfolio

Personal portfolio of Nero Alfaro, a Grade X student at SMAN 1 Nguter:
English communication, technology & AI exploration.

> "Think Globally. Communicate Confidently. Innovate Continuously."

## Tech stack

- **Vite** — build tool
- **TypeScript** — application logic (no React)
- **Tailwind CSS v4** — utility styling (`@tailwindcss/vite`)
- **Native CSS3** — design tokens, custom effects, animations
- **Web Components style modules** — string-rendering TS components/sections
- **Lucide** — interface icons

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Structure

```
nero-alfaro/ (root proyek ini)
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
├── README.md
├── public/
│   ├── favicon.svg
│   ├── icons/
│   └── images/
│       ├── hero/
│       ├── profile/
│       ├── achievements/
│       ├── prambanan/
│       └── projects/
└── src/
    ├── components/  Navbar, Footer, Button, SectionHeading, AchievementCard, ProjectCard
    ├── sections/    Hero, About, Education, Achievements, Experience, Skills, Technology, Vision, Contact
    ├── styles/      main, variables, typography, components, sections, animations, responsive
    ├── scripts/     main, navigation, animation, gallery, language
    ├── data/        profile, achievements, education, projects
    ├── types/       index
    └── utils/       dom, helpers
```

`dist/` and `node_modules/` are build artifacts and are git-ignored.

To update content (new achievement, education, project), edit only the
matching file in `src/data/` — no design changes needed.

## Language toggle

The header switch toggles EN/ID. Translatable elements carry
`data-en` / `data-id` attributes; the choice is stored in
`localStorage` under `nero-lang`.

## Assets

Replace the `.gitkeep` folders in `public/images/` with real photos,
certificates, and screenshots. Until then, cards use clearly labelled
placeholders — nothing is fabricated.
