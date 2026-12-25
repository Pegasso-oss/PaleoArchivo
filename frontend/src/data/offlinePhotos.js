// src/data/offlinePhotos.js
// Guardar por adelantado las fotos de las fichas para verlas sin conexión (v0.12). El service worker
// (vite.config.js) ya guarda cada foto la primera vez que se ve, en la caché "fotos"; esto la llena de
// una vez con la foto principal de cada ficha en los tres tamaños que usa la web: miniatura, tarjeta y
// ficha. Se guardan con la misma dirección que pide la página, así que el service worker las sirve igual.
//
// Solo se guardan fotos que se pueden descargar con CORS: una respuesta opaca (sin CORS) ocupa varios
// MB de la cuota del navegador por foto. Wikimedia Commons redirige su dirección corta sin CORS, así que
// se pregunta a su API la dirección final de cada miniatura (upload.wikimedia.org sí la sirve con CORS).
// Imgur y upload.wikimedia.org sí admiten CORS. Las fotos de otras webs se siguen guardando al verlas.
import { allAnimals } from "./allData.js";
import { sizedImage } from "./imageFit.js";

export const PHOTO_CACHE = "fotos";   // el cacheName de vite.config.js
const COMMONS_FILEPATH = /^https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/([^?]+)\?width=(\d+)$/;
// Servidores que entregan las fotos con CORS: Imgur y los archivos originales de Wikimedia.
const CORS_HOSTS = /^https:\/\/(i\.imgur\.com|imgur\.com|upload\.wikimedia\.org)\//;
const COMMONS_API = "https://commons.wikimedia.org/w/api.php";
const BATCH = 40;        // títulos por consulta a la API de Commons (máximo 50)
const PARALLEL = 4;      // descargas a la vez

/** Disponible si hay caché y service worker (en la web; la app de Android no tiene service worker). */
export const offlinePhotosSupported = () => typeof window !== "undefined" && "caches" in window
  && !!navigator.serviceWorker?.controller && !window.Capacitor?.isNativePlatform?.();

/** Las direcciones que pide la web para la foto principal de cada ficha, sin repetir. */
export function photoUrls(animals = allAnimals) {
  const urls = new Set();
  for (const { imagen } of animals) {
    if (!imagen) continue;
    ["thumb", "card", "detail"].forEach((size) => urls.add(sizedImage(imagen, size)));
  }
  return [...urls];
}

/** Reparte las direcciones: de Commons (por ancho), de Imgur y del resto (que no se pueden guardar). */
export function classify(urls) {
  const commons = new Map();   // ancho → [{ url, file }]
  const direct = [];
  const other = [];
  for (const url of urls) {
    const match = url.match(COMMONS_FILEPATH);
    if (match) {
      const width = match[2];
      if (!commons.has(width)) commons.set(width, []);
      commons.get(width).push({ url, file: decodeURIComponent(match[1]).replaceAll("_", " ") });
    } else if (CORS_HOSTS.test(url)) {
      // imgur.com/<id>.jpg redirige sin CORS: se descarga de i.imgur.com y se guarda con la dirección de la web.
      direct.push({ url, source: url.replace(/^https:\/\/imgur\.com\//, "https://i.imgur.com/") });
    } else {
      other.push(url);
    }
  }
  return { commons, direct, other };
}

// Dirección final de las miniaturas de Commons: { url de la web → url de upload.wikimedia.org }.
async function resolveCommons(width, items, signal) {
  const resolved = [];
  for (let i = 0; i < items.length; i += BATCH) {
    const chunk = items.slice(i, i + BATCH);
    const params = new URLSearchParams({
      action: "query", format: "json", formatversion: "2", origin: "*", prop: "imageinfo", iiprop: "url",
      iiurlwidth: width, titles: chunk.map((item) => `File:${item.file}`).join("|"),
    });
    const response = await fetch(`${COMMONS_API}?${params}`, { signal });
    if (!response.ok) continue;
    const { query } = await response.json();
    const renamed = new Map((query?.normalized ?? []).map((n) => [n.from, n.to]));
    const byTitle = new Map((query?.pages ?? []).map((page) => [page.title, page.imageinfo?.[0]?.thumburl]));
    for (const item of chunk) {
      const title = `File:${item.file}`;
      const source = byTitle.get(renamed.get(title) ?? title);
      if (source) resolved.push({ url: item.url, source });
    }
  }
  return resolved;
}

/**
 * Descarga y guarda las fotos. `onProgress({ done, total, saved, failed, bytes })` se llama tras cada una.
 * Las que ya están en la caché no se vuelven a descargar. Devuelve el resumen final, con `other`: las
 * fotos de webs sin CORS, que no se pueden guardar por adelantado.
 */
export async function savePhotos({ onProgress = () => {}, signal, animals = allAnimals } = {}) {
  const cache = await caches.open(PHOTO_CACHE);
  const { commons, direct, other } = classify(photoUrls(animals));
  const pending = [];
  for (const item of [...direct, ...[...commons.values()].flat()]) {
    if (!(await cache.match(item.url))) pending.push(item);
  }
  const already = direct.length + [...commons.values()].flat().length - pending.length;
  const state = { done: 0, total: pending.length, saved: 0, failed: 0, bytes: 0, already, other: other.length };
  onProgress({ ...state });

  // Las de Commons necesitan antes su dirección final.
  const pendingCommons = new Map();
  for (const item of pending) {
    const match = item.url.match(COMMONS_FILEPATH);
    if (!match) continue;
    if (!pendingCommons.has(match[2])) pendingCommons.set(match[2], []);
    pendingCommons.get(match[2]).push({ url: item.url, file: decodeURIComponent(match[1]).replaceAll("_", " ") });
  }
  const queue = pending.filter((item) => !COMMONS_FILEPATH.test(item.url));
  for (const [width, items] of pendingCommons) {
    const resolved = await resolveCommons(width, items, signal);
    queue.push(...resolved);
    state.failed += items.length - resolved.length;
    state.done += items.length - resolved.length;
  }
  onProgress({ ...state });

  const worker = async () => {
    while (queue.length) {
      if (signal?.aborted) return;
      const { url, source } = queue.shift();
      try {
        const response = await fetch(source, { mode: "cors", signal });
        if (!response.ok) throw new Error(String(response.status));
        const blob = await response.blob();
        await cache.put(url, new Response(blob, { headers: { "Content-Type": response.headers.get("Content-Type") ?? blob.type } }));
        state.saved += 1;
        state.bytes += blob.size;
      } catch (err) {
        if (err.name === "AbortError") return;
        state.failed += 1;
      }
      state.done += 1;
      onProgress({ ...state });
    }
  };
  await Promise.all(Array.from({ length: PARALLEL }, worker));
  return { ...state };
}
