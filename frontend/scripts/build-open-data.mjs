// scripts/build-open-data.mjs — se ejecuta tras `vite build` (postbuild).
// Datos abiertos (v0.11): escribe en dist/datos/ archivos JSON de solo lectura que Vercel sirve como
// estáticos, sin depender del backend:
//   /datos/fichas.json        todas las fichas, sin artículos (índice ligero)
//   /datos/fichas/<id>.json   una ficha con su artículo en los cuatro idiomas
// vercel.json les añade CORS abierto para que otras webs puedan leerlos.
import { mkdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { buildCatalog } from "./catalog/catalog.mjs";

const SITE = "https://paleoarchivo.vercel.app";
const OUT = new URL("../dist/datos/", import.meta.url);

export const recordUrl = (nombre) => `${SITE}/animal/${encodeURIComponent(nombre.toLowerCase())}`;

// Ficha pública: los datos de la web más su yacimiento y su dirección. Las fotos conservan la página
// de Wikimedia Commons con su autor y licencia (imagenFuente).
export function publicRecord({ _id, periodo, ficha, coords }) {
  return { id: _id, periodo, ...ficha, yacimiento: coords ?? null, url: recordUrl(ficha.nombre) };
}

export async function buildOpenData() {
  const catalog = await buildCatalog();
  const generado = new Date().toISOString();
  const aviso = "Datos de PaleoArchivo. Cada foto tiene el autor y la licencia de su página en Wikimedia Commons (imagenFuente); cada ficha cita sus fuentes (fuentes).";
  const fichas = catalog.fichas.map(publicRecord);
  return {
    index: { generado, total: fichas.length, aviso, fichas },
    records: catalog.fichas.map((f) => ({ id: f._id, data: { generado, aviso, ...publicRecord(f), articulos: f.articulos } })),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { index, records } = await buildOpenData();
  await mkdir(new URL("fichas/", OUT), { recursive: true });
  await writeFile(new URL("fichas.json", OUT), JSON.stringify(index));
  for (const { id, data } of records) await writeFile(new URL(`fichas/${id}.json`, OUT), JSON.stringify(data));
  console.log(`Datos abiertos: ${index.total} fichas en dist/datos/.`);
}
