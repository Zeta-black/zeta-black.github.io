import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/*
 * Where the site will live on GitHub Pages.
 *
 *   https://<username>.github.io/            ->  '/'
 *   https://<username>.github.io/portfolio/  ->  '/portfolio/'
 *
 * Change this one line and everything (images, resume, fonts) follows.
 */
const BASE = '/'

export default defineConfig({
  base: BASE,
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    chunkSizeWarningLimit: 700,
  },
})
