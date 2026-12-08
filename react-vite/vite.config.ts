import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path for GitHub Pages project site (https://yonaszerfu.github.io/yonas-portfolio/)
// Change to '/' if you deploy to a custom domain or <username>.github.io repo.
export default defineConfig({
  base: '/yonas-portfolio/',
  plugins: [react()],
})
