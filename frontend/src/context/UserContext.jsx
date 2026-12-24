// src/context/UserContext.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { UserContext } from './contexts';
import { getInitialLanguage } from './initialLanguage';
import { loadLanguage } from '../data/i18n';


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

  // El idioma de la página para lectores de pantalla, traductores y buscadores.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  // Cambia de idioma cuando sus textos ya están descargados (data/i18n.js) y lo guarda en localStorage.
  const setLanguage = (lang) => {
    localStorage.setItem('lang', lang);
    loadLanguage(lang).then(() => setLanguageState(lang));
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
