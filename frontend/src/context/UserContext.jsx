// src/context/UserContext.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { UserContext } from './contexts';

const SUPPORTED_LANGUAGES = ['es','en','fr','it']; // Declaro una constante que indica los idiomas que tenemos

// Esta función decide qué idioma usar la primera vez que alguien entra.
function getInitialLanguage() {
   // Leemos el idioma elegido antes por este usuario, si existe.
   const savedLanguage = localStorage.getItem('lang');

  if (SUPPORTED_LANGUAGES.includes(savedLanguage)) { // Si ya existe un idioma guardado y es válido, lo respetamos.
    return savedLanguage; // Devolvemos el idioma guardado y terminamos la función.
  }

  const browserLanguages = navigator.languages?.length // Leemos la lista de idiomas preferidos del navegador.
    ? navigator.languages // Si el navegador aporta varios idiomas, usamos esa lista.
    : [navigator.language]; // Si solo aporta un idioma, lo convertimos en una lista de un elemento.
  
  const detectedLanguage = browserLanguages // Convertimos valores como “en-GB” o “es-ES” en “en” y “es”.
    .map((language) => language?.split('-')[0].toLowerCase()) // Recorremos cada idioma del navegador.
    .find((language) => SUPPORTED_LANGUAGES.includes(language)); // Nos quedamos con el primer idioma que PaleoArchivo soporte.
  
  return detectedLanguage || 'en'; // Si encontramos uno soportado, lo usamos; si no, mostramos inglés.
}

export const UserProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [language, setLanguageState] = useState(getInitialLanguage); // Creamos el estado del idioma usando la función anterior solo al iniciar la web.

  // Persistir tema + clase CSS
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light-theme', 'dark-theme');
    root.classList.add(`${theme}-theme`);
    root.classList.add(theme === 'light' ? 'light-theme' : 'dark-theme');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  // Persistir idioma en localStorage
  const setLanguage = (lang) => {
    setLanguageState(lang);
    localStorage.setItem('lang', lang);
  };

  const value = useMemo(() => ({
    theme,
    toggleTheme,
    language,
    setLanguage,
  }), [theme, language]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

// useUser se exporta desde context/useUser.js — importa siempre desde ahí
