import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

// GitHub Pages serves static files only. The site uses BrowserRouter, so every
// real route needs its own index.html (a copy of the shell) to answer with 200
// on direct open or refresh. Unknown paths fall back to 404.html, which is also
// a copy of the shell and lets the router render the "not found" page.
const ROUTES = [
  'timeline',
  'sources',
  'narva',
  'narva/background',
  'narva/battle',
  'narva/aftermath',
  'narva/people',
  'narva/map',
  'narva/quiz',
  'lesnaya',
  'lesnaya/background',
  'lesnaya/battle',
  'lesnaya/aftermath',
  'lesnaya/people',
  'lesnaya/map',
  'lesnaya/quiz',
  'poltava',
  'poltava/background',
  'poltava/battle',
  'poltava/aftermath',
  'poltava/people',
  'poltava/map',
  'poltava/quiz',
];

function pagesRoutes() {
  return {
    name: 'pages-routes',
    closeBundle() {
      const index = resolve(process.cwd(), 'dist/index.html');
      if (!existsSync(index)) return;
      copyFileSync(index, resolve(process.cwd(), 'dist/404.html'));
      for (const route of ROUTES) {
        const dir = resolve(process.cwd(), 'dist', route);
        mkdirSync(dir, { recursive: true });
        copyFileSync(index, resolve(dir, 'index.html'));
      }
    },
  };
}

export default defineConfig({
  base: '/great-northern-war/',
  plugins: [react(), tailwindcss(), pagesRoutes()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 2048,
  },
});
