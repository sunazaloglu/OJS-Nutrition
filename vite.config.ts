import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// vite.config.ts'in bulunduğu klasör = proje kökü (index.html, src/ burada)
const projectRoot = fileURLToPath(new URL('.', import.meta.url))

// Kullanıcı tarafından Cursor workspace'ine yüklenen görseller bu klasörde.
// Vite dev/build sırasında bu klasörü serbest bırakıp alias ile import edebiliyoruz.
const externalAssetsDir = fileURLToPath(
  new URL('../.cursor/projects/Users-sunazaloglu-OJS-Nutrition/assets/', import.meta.url),
)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@assets': externalAssetsDir,
    },
  },
  server: {
    fs: {
      // allow verince varsayılan liste sıfırlanır; proje kökü mutlaka dahil olmalı.
      allow: [projectRoot, externalAssetsDir],
    },
  },
})
