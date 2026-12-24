// src/data/openData.js
// Direcciones de los datos abiertos (v0.11): los JSON que genera scripts/build-open-data.mjs al
// compilar y el código para insertar la tarjeta de una ficha (/insertar/<nombre>) en otra web.
import { animalPath } from "./randomAnimal.js";

export const SITE = "https://paleoarchivo.vercel.app";
export const OPEN_DATA_INDEX = `${SITE}/datos/fichas.json`;
export const openDataRecord = (id) => `${SITE}/datos/fichas/${id}.json`;
export const embedUrl = (animal, language) => `${SITE}${animalPath(animal).replace("/animal/", "/insertar/")}?lang=${language}`;

export const embedCode = (animal, language) =>
  `<iframe src="${embedUrl(animal, language)}" width="360" height="560" `
  + `style="border:0;border-radius:16px;max-width:100%" loading="lazy" title="${animal.nombre} · PaleoArchivo"></iframe>`;
