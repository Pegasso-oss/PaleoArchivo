// src/data/beta.js
// Beta cerrada de la app de Android (v0.12). Google Play pide que una cuenta nueva tenga al menos
// 12 personas probando la app durante 14 días antes de publicarla para todos. La prueba cerrada usa una
// lista de correos: en /beta cada tester deja su correo de Google (backend/routes/beta.js), el
// responsable lo copia en Play Console desde la pestaña «Beta» del panel, y el tester acepta la
// invitación y se instala la app. La portada anuncia la página. Cuando la app salga en producción,
// pon `open: false`: desaparecen el aviso, el enlace del menú y la página (que lleva a la portada).
const PACKAGE = "com.pegasso.paleoarchivo";

export const BETA = {
  open: true,
  // Enlace de participación de la prueba cerrada (Play Console → Prueba cerrada → Testers).
  optInUrl: `https://play.google.com/apps/testing/${PACKAGE}`,
  playUrl: `https://play.google.com/store/apps/details?id=${PACKAGE}`,
  testers: 12,
  days: 14,
};

// Dentro de la propia app de Android no tiene sentido pedir que la instalen.
const isNativeApp = typeof window !== "undefined" && !!window.Capacitor?.isNativePlatform?.();

export const showBeta = BETA.open && !isNativeApp;
