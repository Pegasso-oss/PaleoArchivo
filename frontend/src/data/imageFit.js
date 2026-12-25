// src/data/imageFit.js
// Las imágenes de Wikimedia Commons (las que tienen `fuente`) son reconstrucciones o fotos de museo
// sobre fondo claro y con proporciones variadas: se muestran enteras. El resto llena el marco.
export const photoFitClass = (photo) => (photo.fuente ? "object-contain bg-[#f3efe8]" : "object-cover");

export const imageFitClass = (animal) => photoFitClass({ fuente: animal?.imagenFuente });

// Tamaño de la foto según dónde se muestra. Las listas y tarjetas no necesitan la foto a 800 px:
// en Wikimedia Commons se pide el ancho en la dirección (?width=) y en Imgur con una letra tras el id
// (t = 160 px, l = 640 px). Con otros servidores se devuelve la dirección tal cual.
//   "thumb": miniaturas de 30-60 px (listas, rivales, favoritos)
//   "card": tarjetas de ficha (DinoCard)
//   "detail": foto principal de la ficha (h = 1024 px: el original de Imgur puede pesar varios MB)
const SIZES = {
  thumb: { commons: 120, imgur: "t" },
  card: { commons: 500, imgur: "l" },
  detail: { commons: 800, imgur: "h" },
};
const COMMONS_WIDTH = /^(https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/[^?]+\?width=)\d+$/;
const IMGUR = /^https:\/\/(?:i\.)?imgur\.com\/([A-Za-z0-9]{5,8})\.(jpe?g|png)$/i;

export function sizedImage(url, size) {
  const target = SIZES[size];
  if (!url || !target) return url;
  if (COMMONS_WIDTH.test(url)) return url.replace(COMMONS_WIDTH, `$1${target.commons}`);
  const imgur = url.match(IMGUR);
  if (imgur) return `https://i.imgur.com/${imgur[1]}${target.imgur}.${imgur[2]}`;
  return url;
}
