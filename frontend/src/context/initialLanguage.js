// src/context/initialLanguage.js
// Idioma con el que arranca la web: lo usan UserContext y main.jsx (que lo carga antes de pintar).
export const SUPPORTED_LANGUAGES = ['es','en','fr','it']; // Declaro una constante que indica los idiomas que tenemos

// Esta función decide qué idioma usar la primera vez que alguien entra.
export function getInitialLanguage() {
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
