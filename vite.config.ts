import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/', // Base path pour Hostinger (racine du domaine)
  server: {
    port: 5502,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
