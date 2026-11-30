import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Na Vercel, caminhos a partir da raiz (o vercel.json manda qualquer URL para o index.html);
  // fora dela, relativos, para abrir em prévias e como arquivo solto.
  base: process.env.VERCEL ? '/' : './',
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/__tests__/setup.ts'],
    css: false,
  },
})
