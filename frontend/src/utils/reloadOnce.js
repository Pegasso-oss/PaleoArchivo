// src/utils/reloadOnce.js
// Cuando se publica una versión nueva, los archivos de cada página cambian de nombre y los antiguos dejan de
// existir. Una pestaña abierta desde antes pide entonces archivos que ya no están y la página se quedaba en
// blanco. Se recarga la misma dirección, que trae la versión publicada; solo una vez cada 10 s, para no
// entrar en un bucle si el fallo es otro (sin conexión y sin la página guardada, por ejemplo).
const KEY = "paleo_chunk_reload";
let reloading = false;

// Devuelve true si la página se está recargando (o empieza a hacerlo ahora).
export function reloadOnce() {
  if (reloading) return true;
  let last = 0;
  try { last = Number(sessionStorage.getItem(KEY)) || 0; } catch { /* sin sessionStorage */ }
  if (Date.now() - last < 10_000) return false;
  try { sessionStorage.setItem(KEY, String(Date.now())); } catch { /* sin sessionStorage */ }
  reloading = true;
  window.location.reload();
  return true;
}
