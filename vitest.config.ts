/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    globals: false
  },
  resolve: {
    alias: {
      '@': new URL('./src/renderer/src/', import.meta.url).pathname,
      '@shared': new URL('./src/shared/', import.meta.url).pathname
    }
  }
})
