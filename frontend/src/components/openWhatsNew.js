// src/components/openWhatsNew.js
// Abre la tarjeta de novedades (WhatsNewPopup) encima de la página actual, desde cualquier sitio.
export const OPEN_WHATS_NEW_EVENT = "paleo:open-whats-new";

export const openWhatsNew = () => window.dispatchEvent(new Event(OPEN_WHATS_NEW_EVENT));
