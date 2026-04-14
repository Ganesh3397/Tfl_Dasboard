import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Disable fast refresh in development to reduce overhead
      fastRefresh: false,
      // Optimize JSX runtime
      jsxImportSource: 'react'
    })
  ],
  
  // Performance optimizations
  server: {
    // Reduce HMR overhead
    hmr: {
      overlay: false // Disable error overlay for better performance
    },
    // Disable file watching for better performance
    watch: {
      usePolling: false,
      interval: 1000
    }
  },
  
  // Build optimizations
  build: {
    // Minify for better performance
    minify: 'esbuild',
    // Reduce chunk size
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
  
  // Disable source maps in development for better performance
  css: {
    devSourcemap: false
  },
  
  // Optimize dependencies
  optimizeDeps: {
    // Pre-bundle heavy dependencies
    include: ['react', 'react-dom', 'lucide-react', 'framer-motion'],
    // Exclude problematic dependencies
    exclude: ['html2canvas', 'jspdf']
  }
})
