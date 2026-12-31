import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: { port: 5280, strictPort: true, open: true },
  build: { cssTarget: ['chrome100', 'firefox100', 'safari15.4'] },
})
