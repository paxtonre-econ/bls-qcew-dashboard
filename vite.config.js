import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/blsapi': {
        target: 'https://api.bls.gov',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/blsapi/, '')
      },
      '/cewdata': {
        target: 'https://data.bls.gov',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/cewdata/, '')
      }
    }
  }
})