import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` keeps the build portable: it works on Netlify, Vercel and on a
// GitHub Pages sub-path (https://user.github.io/svenska-tillsammans/) alike.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
