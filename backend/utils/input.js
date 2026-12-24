// utils/input.js — comprobaciones pequeñas para los datos que llegan del navegador.
// Los identificadores de ficha son números o palabras cortas ("114", "haootia-1"); los textos que se
// guardan junto a ellos (nombre, dieta, era) solo sirven para mostrarlos, así que se recortan.

// Un identificador de ficha válido: número o texto de letras, cifras, guiones o guiones bajos.
const validId = (value) => (typeof value === 'string' || typeof value === 'number')
  && /^[\w-]{1,40}$/.test(String(value));

// Texto recortado a `max` caracteres; cualquier otra cosa que no sea texto queda en ''.
const shortText = (value, max) => (typeof value === 'string' ? value.slice(0, max) : '');

// Tope de elementos guardados por cuenta: el catálogo tiene unos cientos de fichas, así que solo lo
// alcanza quien envía identificadores inventados en bucle.
const MAX_ITEMS = 1000;

module.exports = { validId, shortText, MAX_ITEMS };
