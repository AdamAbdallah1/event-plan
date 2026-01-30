import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/demo/event-plan/', // so we can deploy under /demo/event-plan
  build: {
    outDir: 'dist/demo/event-plan',
    emptyOutDir: true
  }
})
