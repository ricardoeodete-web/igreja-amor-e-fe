import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // './' para o site funcionar no GitHub Pages (subcaminho do repo) e no preview local
  base: './',
  plugins: [react()],
})
