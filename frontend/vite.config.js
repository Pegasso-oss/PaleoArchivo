import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Sin conexión (v0.12): un service worker guarda la web entera al visitarla (todo el código, que incluye
// todas las fichas y sus artículos en los cuatro idiomas) y las fotos a medida que se ven; «Fotos sin
// conexión» (src/data/offlinePhotos.js) llena la misma caché "fotos" de una vez. Se registra
// desde main.jsx, nunca dentro de la app de Android (Capacitor ya lleva la web dentro).
const pwa = VitePWA({
  registerType: 'autoUpdate',
  injectRegister: false,
  manifest: false, // se usa public/site.webmanifest
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,webp,png,ico,woff,woff2}'],
    // Fuera de la copia sin conexión: los datos abiertos (son para otras webs), los PNG originales de las
    // medallas (la web usa sus WebP) y lo que solo sirve para imprimir en PDF. Se descargan al usarse.
    globIgnores: [
      'datos/**', 'achievements/*.png', 'fonts/**',
      'assets/recordPdf-*.js', 'assets/html2canvas-*.js', 'assets/index.es-*.js', 'assets/purify.es-*.js',
    ],
    maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
    navigateFallback: '/index.html',
    navigateFallbackDenylist: [/^\/api\//, /^\/datos\//],
    cleanupOutdatedCaches: true,
    clientsClaim: true,
    skipWaiting: true,
    runtimeCaching: [
      {
        // Fotos de las fichas: se guardan al verlas y se sirven desde la caché después.
        urlPattern: ({ request, sameOrigin, url }) => request.destination === 'image' && !sameOrigin && !url.hostname.endsWith('tile.openstreetmap.org'),
        handler: 'CacheFirst',
        options: {
          cacheName: 'fotos',
          expiration: { maxEntries: 400, maxAgeSeconds: 60 * 60 * 24 * 60 },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      {
        // Teselas de los mapas (Leaflet, OpenStreetMap): caché propia y limitada, para no desplazar las fotos de las fichas.
        urlPattern: ({ url }) => url.hostname.endsWith('tile.openstreetmap.org'),
        handler: 'CacheFirst',
        options: {
          cacheName: 'mapas',
          expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 30 },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      {
        // Costas de Pangea en movimiento (public/pangea): 67 archivos, se guardan al verse y no en la copia inicial.
        // Se revalidan en segundo plano por si se regeneran con npm run paleogeography.
        urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith('/pangea/'),
        handler: 'StaleWhileRevalidate',
        options: {
          cacheName: 'pangea',
          expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 90 },
          cacheableResponse: { statuses: [200] },
        },
      },
    ],
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pwa],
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
