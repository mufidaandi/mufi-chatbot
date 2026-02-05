import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    // Build as library for embedding
    lib: {
      entry: 'src/embed.jsx',
      name: 'MufiChatbot',
      fileName: 'mufi-chatbot',
      formats: ['iife'], // Immediately Invoked Function Expression for easy embedding
    },
    rollupOptions: {
      output: {
        // Ensure external dependencies are bundled
        inlineDynamicImports: true,
      },
    },
  },
})
