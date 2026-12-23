/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The published site lives at the repo root (index.html + assets/ + img/),
// where GitHub Pages can serve it straight from a branch root. The
// development entry is app.html; scripts/finalize.mjs renames the build
// output (dist/app.html) to the canonical index.html after every build.
export default defineConfig({
  // Relative asset paths so the built site works from any folder (GitHub Pages, Netlify, etc.)
  base: './',
  plugins: [
    react(),
    {
      // In dev, http://localhost:5173/ serves the fresh app entry.
      name: 'dev-root-redirect',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url === '/') req.url = '/app.html'
          next()
        })
      },
    },
  ],
  build: {
    rollupOptions: {
      input: fileURLToPath(new URL('./app.html', import.meta.url)),
    },
  },
  server: { host: '0.0.0.0', port: 5173, allowedHosts: ['.e2b.app'] },
  preview: { host: '0.0.0.0', port: 4173, allowedHosts: ['.e2b.app'] },
  test: { environment: 'node' },
})
