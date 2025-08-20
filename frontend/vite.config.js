import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist', // 🔧 Build फोल्डर बदलत नाही
  },
  base: './', // ✅ ही ओळ अत्यंत महत्वाची आहे – फाइल्स relative URL वापरतील
  server: {
    proxy: {
      '/api': 'http://localhost:8080', // ✅ Backend proxy
    },
  },
});
