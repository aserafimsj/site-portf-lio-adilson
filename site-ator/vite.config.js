import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'
import { metadadosHtml } from './src/lib/metadados.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), imagetools(), metadadosHtml()],
})
