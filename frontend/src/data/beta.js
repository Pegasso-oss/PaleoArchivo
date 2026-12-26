// src/data/beta.js
// Beta cerrada de la app de Android (v0.12). Google Play pide que una cuenta nueva tenga al menos
// 12 personas probando la app durante 14 días antes de publicarla para todos. La página /beta explica
// cómo apuntarse y la portada la anuncia. Cuando la app salga en producción, pon `open: false` y
// desaparecen el aviso, el enlace del menú y la página (que entonces lleva a la ficha de Google Play).
const PACKAGE = "com.pegasso.paleoarchivo";

export const BETA = {
  open: true,
  // Grupo de Google al que se unen los testers; en Play Console es la lista de testers de la prueba
  // cerrada. Debe permitir que cualquiera se una sin pedir permiso.
  groupUrl: "https://groups.google.com/g/paleoarchivo-testers",
  // Enlace de participación de la prueba cerrada (Play Console → Prueba cerrada → Testers).
  optInUrl: `https://play.google.com/apps/testing/${PACKAGE}`,
  playUrl: `https://play.google.com/store/apps/details?id=${PACKAGE}`,
  testers: 12,
  days: 14,
};

// Dentro de la propia app de Android no tiene sentido pedir que la instalen.
const isNativeApp = typeof window !== "undefined" && !!window.Capacitor?.isNativePlatform?.();

export const showBeta = BETA.open && !isNativeApp;
