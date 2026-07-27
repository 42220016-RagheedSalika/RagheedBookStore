import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use: npm run build:pages  → base /RagheedBookStore/ for GitHub Pages
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'pages' ? '/RagheedBookStore/' : '/',
}))
