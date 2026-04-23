import { defineConfig } from 'vite'

export default defineConfig({
  base: '/wijn-tool/',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})
