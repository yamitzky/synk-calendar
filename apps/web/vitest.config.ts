/// <reference types="vitest/config" />
import path from 'node:path'
import { defineProject } from 'vitest/config'

export default defineProject({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
  },
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './app'),
    },
  },
})
