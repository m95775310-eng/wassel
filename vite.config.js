/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // اسم المستودع: الصفحة تُخدم من https://m95775310-eng.github.io/wassel/
  base: '/wassel/',
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
    passWithNoTests: true,
  },
})
