// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),       // 🌟 ここの一番後ろにカンマ「,」が必要です！
    tailwindcss(), 
  ],
})