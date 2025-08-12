import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(), // Vue 3 support
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),  // Now @ maps to /src
      '@components': path.resolve(__dirname, './src/components'),
      '@views': path.resolve(__dirname, './src/views'),
      '@assets': path.resolve(__dirname, './src/assets'),
    },
  },
  css: {
    postcss: './postcss.config.js', // TailwindCSS will use this
  },
  server: {
    port: 5173, // Change if you want another dev server port
    open: true, // Auto-open in browser
  },
})
