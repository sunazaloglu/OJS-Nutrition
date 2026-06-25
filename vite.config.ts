import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Görseller repo içinde src/assets altında tutulur ve @assets ile import edilir.
const assetsDir = fileURLToPath(new URL('./src/assets/', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@assets': assetsDir,
    },
  },
})
