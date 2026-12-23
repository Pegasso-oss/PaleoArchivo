// src/data/shareMeta.js
// Etiquetas de vista previa (Open Graph y X/Twitter) de cada ficha; las de la portada están en index.html.
// Las usa el middleware de Vercel (middleware.js) para que, al compartir /animal/<nombre>, la red social
// muestre el nombre, la descripción y la foto del animal en vez de la portada genérica.
import { displayName, SITE } from "./site.js";

const MAX_DESCRIPTION = 200;

const shorten = (text) =>
  text.length <= MAX_DESCRIPTION ? text : `${text.slice(0, text.lastIndexOf(" ", MAX_DESCRIPTION - 1))}…`;

export const animalMeta = (animal) => ({
  title: `${displayName(animal.nombre)} · PaleoArchivo`,
  description: shorten(animal.descripcion),
  url: `https://${SITE}/animal/${encodeURIComponent(animal.nombre.toLowerCase())}`,
  image: `https://${SITE}/api/image?src=${encodeURIComponent(animal.imagen)}`,
  card: "summary_large_image",
});

const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const metaTags = ({ title, description, url, image, card }) => [
  `<title>${escape(title)}</title>`,
  `<meta name="description" content="${escape(description)}" />`,
  `<meta property="og:type" content="website" />`,
  `<meta property="og:site_name" content="PaleoArchivo" />`,
  `<meta property="og:title" content="${escape(title)}" />`,
  `<meta property="og:description" content="${escape(description)}" />`,
  `<meta property="og:url" content="${escape(url)}" />`,
  `<meta property="og:image" content="${escape(image)}" />`,
  `<meta name="twitter:card" content="${card}" />`,
  `<meta name="twitter:site" content="@PaleoArchivo" />`,
  `<meta name="twitter:title" content="${escape(title)}" />`,
  `<meta name="twitter:description" content="${escape(description)}" />`,
  `<meta name="twitter:image" content="${escape(image)}" />`,
].join("\n    ");
