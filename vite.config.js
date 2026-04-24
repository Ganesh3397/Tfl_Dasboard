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
  
  // HMR enabled for faster development
  server: {
    port: 5173,
    host: true,
    hmr: true,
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
