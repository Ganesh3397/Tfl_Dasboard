import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Optimize JSX runtime
      jsxImportSource: 'react'
    })
  ],
  
  // Fix WebSocket HMR issues completely
  server: {
    port: 5173,
    host: true,
    // Completely disable HMR to fix WebSocket issues
    hmr: false,
    // Alternative HMR configuration if needed
    // hmr: {
    //   overlay: false,
    //   port: 5173,
    //   clientPort: 5173,
    //   host: 'localhost'
    // },
    watch: {
      usePolling: false,
      interval: 1000,
      ignored: ['**/node_modules/**', '**/dist/**', '**/git/**']
    },
    fs: {
      strict: false
    },
    cors: true
  },
  
  // Build optimizations
  build: {
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['lucide-react'],
          utils: ['framer-motion']
        }
      }
    }
  },
  
  css: {
    devSourcemap: true
  },
  
  optimizeDeps: {
    include: ['react', 'react-dom', 'lucide-react', 'framer-motion'],
    exclude: ['html2canvas', 'jspdf']
  }
})
