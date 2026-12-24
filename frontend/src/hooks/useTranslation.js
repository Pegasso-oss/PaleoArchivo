// src/hooks/useTranslation.js
// Uso: const { t, tSection } = useTranslation();
//   t('header.login')           → string
//   tSection('dinoDetail')      → objeto completo de la sección
//   t('profile.viewAll', { n: 5 }) → interpola {n}
//
// dietLabels se genera dinámicamente desde dietConfig.js —
// NO está en translations.js para evitar duplicación.

import { useUser } from '../context/useUser';
import { loadedLanguage } from '../data/i18n';
import { DIET_CONFIG } from '../data/dietConfig';

/**
 * Accede a cualquier clave de traducción con notación de punto.
 * Interpolación simple: t('profile.viewAll', { n: 5 })
 */
const resolve = (obj, path) => {
  return path.split('.').reduce((acc, key) => acc?.[key], obj);
};

const interpolate = (str, vars = {}) => {
  if (typeof str !== 'string') return str;
  return str.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? `{${key}}`);
};

export const useTranslation = () => {
  const { language } = useUser();
  // Siempre está cargado: main.jsx carga el inicial y UserContext el nuevo antes de cambiar.
  const lang = loadedLanguage(language);

  /**
   * t('header.login') → "Iniciar Sesión"
   * t('profile.viewAll', { n: 7 }) → "Ver los 7 favoritos →"
   */
  const t = (path, vars) => {
    const value = resolve(lang, path);
    // Todas las claves existen en los 4 idiomas (lo comprueba validate:i18n en CI).
    if (value === undefined) throw new Error(`Falta la traducción "${path}" (${language})`);
    return interpolate(value, vars);
  };

  /**
   * tSection('dinoDetail') → objeto completo de la sección
   * tSection('dietLabels') → generado dinámicamente desde dietConfig
   */
  const tSection = (section) => {
    if (section === 'dietLabels') {
      // Genera el mapa { dieta: label } para el idioma activo
      return Object.fromEntries(
        Object.entries(DIET_CONFIG).map(([key, cfg]) => [
          key,
          cfg.labels[language],
        ])
      );
    }
    if (!lang[section]) throw new Error(`Falta la sección de traducción "${section}" (${language})`);
    return lang[section];
  };

  return { t, tSection, language };
};
