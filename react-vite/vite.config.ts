import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path set to '/' for root deployments (e.g., Vercel or custom domain).
export default defineConfig({
  base: '/',
  plugins: [react()],
})
