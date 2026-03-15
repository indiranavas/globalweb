import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
 base: './', // hace rutas relativas en index.html (mejor)
  plugins: [react()],
   base: '/globalweb/'
})

