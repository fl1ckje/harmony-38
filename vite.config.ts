import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import VueRouter from 'vue-router/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/harmony-38/', // TODO заменить на URL репозитория для демки и на финальный URL для прода
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    VueRouter({
      routesFolder: 'src/pages',
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // никакого base64 в бандле: все картинки — отдельные файлы
    assetsInlineLimit: 0,
  },
})
