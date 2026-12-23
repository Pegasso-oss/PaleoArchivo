/**
 * paleomapCoords.js
 * Coordenadas modernas (lon, lat) del lugar de hallazgo fósil de cada animal.
 * GPlates Web Service las reconstruye automáticamente a la posición paleogeográfica
 * correspondiente a cada periodo.
 */

// Región (continente actual) del yacimiento de referencia. La usan la búsqueda avanzada
// y los relacionados; "oceans" marca especies sin un yacimiento continental representativo.
export const REGIONS = ["africa", "asia", "europe", "north-america", "south-america", "oceania", "oceans"];

// Coordenadas de cada ficha, generadas desde el catálogo editorial (scripts/catalog).
import { ANIMAL_COORDS } from "./animalCoords.js";

export { ANIMAL_COORDS };

/**
 * Devuelve los hallazgos de un array de animales del catálogo
 * con sus coordenadas de hallazgo modernas.
 * Los animales sin coordenadas conocidas se omiten.
 */
export function getHallazgosForAnimals(animals) {
  return animals
    .map(a => {
      const coords = ANIMAL_COORDS[a.nombre.toUpperCase()];
      if (!coords) return null;
      return {
        nombre: a.nombre,
        id: a.id,
        lon: coords.lon,
        lat: coords.lat,
      };
    })
    .filter(Boolean);
}

export const getAnimalCoords = (animal) => ANIMAL_COORDS[animal?.nombre?.toLocaleUpperCase("es")];
