import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Several pages, so unknown addresses give a 404 instead of the home page
  appType: 'mpa',
})
