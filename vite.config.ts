import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves project sites from /<repo>/, so the workflow sets
  // PAGES_BASE. Everything else (local dev, a custom domain, a plain static
  // host at the root) keeps the default '/'.
  base: process.env.PAGES_BASE ?? '/',
  plugins: [react()],
})
