import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/demo-clinica-dental-saltillo/',
  plugins: [react()],
})
