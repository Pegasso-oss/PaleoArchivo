// src/data/kiosk.js
// Modo quiosco (modo museo, v1.0): para tabletas de museos y colegios. Se guarda en el dispositivo
// (sobrevive a recargas y reinicios del navegador) y avisa con un evento a los componentes que lo usan
// (useKiosk). Con él activo, la web oculta las cuentas y vuelve a la portada tras un rato sin uso.
const KEY = "paleo-kiosk";
const EVENT = "paleo-kiosk-change";

// Minutos sin tocar la pantalla tras los que la web vuelve a la portada.
export const KIOSK_IDLE_MINUTES = 3;

export const isKiosk = () => {
  try { return localStorage.getItem(KEY) === "1"; } catch { return false; }
};

function setKiosk(on) {
  try {
    if (on) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch { /* sin almacenamiento: dura lo que la página */ }
  window.dispatchEvent(new Event(EVENT));
}

export function enterKiosk() {
  setKiosk(true);
  // Pantalla completa si el navegador lo permite (necesita que lo pida un toque del usuario).
  document.documentElement.requestFullscreen?.().catch(() => {});
}

export function exitKiosk() {
  setKiosk(false);
  if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
}

export const onKioskChange = (listener) => {
  window.addEventListener(EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(EVENT, listener);
    window.removeEventListener("storage", listener);
  };
};
