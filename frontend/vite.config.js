import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        // Grupos por paquete con prioridad: React va siempre a su trozo, aunque las animaciones dependan
        // de él, y las animaciones (framer-motion) solo las cargan las páginas que las usan.
        codeSplitting: {
          groups: [
            { name: "vendor-react", test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/, priority: 40 },
            { name: "vendor-icons", test: /node_modules[\\/]lucide-react[\\/]/, priority: 30 },
            { name: "vendor-visualization", test: /node_modules[\\/]d3[^\\/]*[\\/]/, priority: 20 },
            { name: "vendor-animation", test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },
  server:{
    allowedHosts: [
      'nonelemental-deb-revealedly.ngrok-free.dev'
    ]
  }
})
