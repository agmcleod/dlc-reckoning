import autoAdapter from '@sveltejs/adapter-auto'
import staticAdapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ mode }) => ({
  plugins: [
    sveltekit({
      adapter: mode === 'production' ? staticAdapter() : autoAdapter(),
      preprocess: vitePreprocess()
    })
  ],
  test: {
    include: ['src/**/*.{test,spec}.{js,ts}'],
    globals: true,
    environment: 'jsdom',
    setupFiles: ['vitest-setup.ts']
  },
  ...(mode === 'test' ? { resolve: { conditions: ['browser'] } } : {})
}))
