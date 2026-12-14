import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// During development, /api requests go to the local backend (npm run server).
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': { target: 'http://localhost:4000', changeOrigin: true },
    },
  },
})
