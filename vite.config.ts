import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/portfolio-lucas-modern/', // ⚠️ IMPORTANT: Remplacez par le nom exact de votre repository GitHub
  server: {
    port: 5502,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
