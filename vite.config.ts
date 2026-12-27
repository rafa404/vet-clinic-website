/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  build: { assetsInlineLimit: 0, license: { fileName: "THIRD-PARTY.txt" } },
  plugins: [react(), {
    name: 'demo-privacy',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace('<head>', '<head><meta http-equiv="Content-Security-Policy" content="default-src \'self\'; connect-src \'none\'; form-action \'none\'; object-src \'none\'; base-uri \'none\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data:">')
    },
  }],
  server: {
    port: 5174,
    strictPort: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
