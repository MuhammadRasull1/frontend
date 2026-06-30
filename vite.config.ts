import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Если ты вернул Tailwind

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: true // Просто true, без квадратных скобок и ссылки
  }
})