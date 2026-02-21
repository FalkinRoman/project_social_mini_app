import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // base только в продакшене для GitHub Pages
  base: mode === 'production' ? '/project_social_mini_app/' : '/',
}))
