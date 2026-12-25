// src/data/photos.js
// Fotos de una ficha para el carrusel: la imagen principal y, detrás, las de su álbum (data/albums.js).
// Cada foto es { url, fuente }: `fuente` es la página del archivo con su autor y licencia, cuando la hay.
import { ALBUMS } from "./albums.js";
import { sizedImage } from "./imageFit.js";

const COMMONS = "https://commons.wikimedia.org/wiki/";

export const commonsPhoto = (file) => ({
  url: `${COMMONS}Special:FilePath/${encodeURIComponent(file)}?width=800`,
  fuente: `${COMMONS}File:${encodeURIComponent(file)}`,
});

export const animalPhotos = (animal) => [
  { url: sizedImage(animal.imagen, "detail"), fuente: animal.imagenFuente },
  ...(ALBUMS[animal.id] ?? []).map(commonsPhoto),
];
