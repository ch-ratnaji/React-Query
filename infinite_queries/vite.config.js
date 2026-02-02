import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strict: true,
    proxy: {
      // Proxy `/api/*` to the SWAPI mirror to avoid CORS in development.
      // Local request `/api/people/` -> https://swapi.py4e.com/api/people/
      '/api': {
        target: 'https://swapi.py4e.com',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '/api'),
      },
    },
  },
})
