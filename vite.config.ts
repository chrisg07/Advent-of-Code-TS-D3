import { defineConfig } from 'vite'

const day = process.env.DAY; // e.g. "2026-06"

export default defineConfig({
  server: { port: 5173 },
  optimizeDeps: {
    entries: day ? [`public/${day}.html`] : undefined,
  },
})
