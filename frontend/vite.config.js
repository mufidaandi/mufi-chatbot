import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode }) => {
  // Build as library for embedding when MODE=embed
  if (mode === 'embed') {
    return {
      plugins: [react()],
      server: {
        port: 5173,
      },
      build: {
        lib: {
          entry: 'src/embed.jsx',
          name: 'MufiChatbot',
          fileName: 'mufi-chatbot',
          formats: ['iife'],
        },
        rollupOptions: {
          output: {
            inlineDynamicImports: true,
          },
        },
      },
    }
  }
  
  // Default: Build as standard SPA
  return {
    plugins: [react()],
    server: {
      port: 5173,
    },
    build: {
      outDir: 'dist',
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },
  }
})
