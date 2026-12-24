import React from 'react';
import { inject } from '@vercel/analytics';
inject();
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
