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
    cors: true,
    proxy: {
      '/loki-api': {
        target: 'http://192.168.0.130:3100',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/loki-api/, ''),
        configure: (proxy, options) => {
          proxy.on('error', (err) => {
            console.log('Loki proxy error', err);
          });
          proxy.on('proxyReq', (proxyReq, req, res) => {
            console.log('Sending Loki request to target:', req.method, req.url);
          });
        }
      }
    }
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
