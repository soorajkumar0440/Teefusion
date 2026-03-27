import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    // Optimize chunk splitting for better caching
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-gsap': ['gsap'],
          'vendor-lenis': ['lenis'],
        },
      },
    },
    // Enable source maps for debugging, minify for production
    sourcemap: false,
    minify: 'esbuild',
    // Target modern browsers
    target: 'es2020',
    // Increase chunk size warning limit
    chunkSizeWarningLimit: 600,
  },
})
