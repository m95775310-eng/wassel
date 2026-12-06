/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // مؤقت: يُضبط على اسم المستودع في مرحلة النشر
  base: './',
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
    passWithNoTests: true,
  },
})
