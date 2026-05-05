import build from '@hono/vite-build/cloudflare-pages'
import devServer from '@hono/vite-dev-server'
import adapter from '@hono/vite-dev-server/cloudflare'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  if (mode === 'editor') {
    // Build the React editor SPA into public/static/
    return {
      plugins: [react()],
      build: {
        outDir: 'public/static',
        emptyOutDir: false,
        rollupOptions: {
          input: {
            editor: 'src/editor-entry.tsx',
            preview: 'src/preview-entry.tsx',
          },
          output: {
            entryFileNames: '[name].js',
            chunkFileNames: 'chunks/[name]-[hash].js',
            assetFileNames: '[name].[ext]',
          },
        },
      },
      define: {
        'process.env.NODE_ENV': '"production"',
      },
    }
  }

  // Default: Hono Cloudflare Pages build
  return {
    plugins: [
      build(),
      devServer({
        adapter,
        entry: 'src/index.tsx',
      }),
    ],
  }
})
