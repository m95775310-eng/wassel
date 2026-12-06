/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // اسم المستودع: الصفحة تُخدم من https://<user>.github.io/wassel-orders/
  base: '/wassel-orders/',
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
    passWithNoTests: true,
  },
})
