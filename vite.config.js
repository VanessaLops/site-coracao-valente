import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Duas páginas: a home (index.html) e a galeria completa (galeria.html)
export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        galeria: resolve(import.meta.dirname, 'galeria.html'),
      },
    },
  },
});
