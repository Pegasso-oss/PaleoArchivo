// src/data/randomAnimal.js
import { allAnimals } from "./allData.js";

// Ficha al azar distinta de `exclude` (una ficha o null). Única implementación del modo aleatorio.
export function pickRandomAnimal(exclude) {
  const pool = allAnimals.filter((a) => a.nombre !== exclude?.nombre);
  return pool[Math.floor(Math.random() * pool.length)];
}

export const animalPath = (animal) => `/animal/${encodeURIComponent(animal.nombre.toLowerCase())}`;
