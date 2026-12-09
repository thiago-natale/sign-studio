// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL } from './site.config.mjs';

// SITE_URL fica em site.config.mjs (fonte única). Site estático (SSG).
export default defineConfig({
  output: 'static',
  site: SITE_URL,
  trailingSlash: 'never',
  // CSS embutido no HTML: sem pedido bloqueante antes do 1º paint (LCP no celular; ~50 KB, ~10 KB com gzip)
  build: { inlineStylesheets: 'always' },
  vite: {
    // Cast: Tailwind e Astro trazem versões diferentes dos tipos do Vite (só tipagem)
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
