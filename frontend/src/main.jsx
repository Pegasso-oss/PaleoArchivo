import React from 'react';
import { inject } from '@vercel/analytics';
// Visitas anónimas de Vercel, solo en la web: la app de Android sirve la web desde el propio teléfono
// (https://localhost), donde no está el punto de recogida de Vercel.
if (!window.Capacitor?.isNativePlatform?.()) inject();
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { UserProvider } from './context/UserContext'
import { FavoritesProvider } from './context/FavoritesContext'
import { TimelineProvider } from './context/TimelineContext'
import ScrollToTop from './components/ScrollToTop'
import './app.css'
import './index.css'
import { getInitialLanguage } from './context/initialLanguage'
import { loadLanguage } from './data/i18n'
import { reloadOnce } from './utils/reloadOnce'

// Un archivo de una versión anterior que ya no existe (páginas, idiomas, PDF): se recarga la dirección una vez.
window.addEventListener('vite:preloadError', () => reloadOnce())

// Sin conexión: el service worker (vite.config.js) se registra en producción y en el navegador; no
// dentro de la app de Android, que ya lleva la web dentro. Se carga aparte para no retrasar la web.
if (import.meta.env.PROD && 'serviceWorker' in navigator && !window.Capacitor?.isNativePlatform?.()) {
  import('virtual:pwa-register').then(({ registerSW }) => registerSW({ immediate: true }))
}

// Solo se descargan los textos del idioma con el que arranca la web; se pinta cuando están.
loadLanguage(getInitialLanguage()).then(() => ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UserProvider>
      <FavoritesProvider>
        <TimelineProvider>
          <BrowserRouter>
            <ScrollToTop />
            <App />
          </BrowserRouter>
        </TimelineProvider>
      </FavoritesProvider>
    </UserProvider>
  </React.StrictMode>,
));
