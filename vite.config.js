// Config de base pour Vite avec Vue
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // important pour que ça marche dans Docker
  server: {
    host: '0.0.0.0',
    port: 5173
  }
})