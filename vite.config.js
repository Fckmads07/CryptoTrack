import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // En développement, l'API tourne à côté (python main.py). En ligne, elle est servie par le même site.
  server: { proxy: { '/api': 'http://127.0.0.1:8000' } },
})
