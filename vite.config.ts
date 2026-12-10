import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative base: works both at localhost root and on the GitHub Pages
  // sub-path (/nero-alfaro-portfolio/) without extra type dependencies.
  base: './',
  plugins: [tailwindcss()],
});
