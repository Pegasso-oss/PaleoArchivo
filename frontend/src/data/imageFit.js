// src/data/imageFit.js
// Las imágenes de Wikimedia Commons (las que tienen `fuente`) son reconstrucciones o fotos de museo
// sobre fondo claro y con proporciones variadas: se muestran enteras. El resto llena el marco.
export const photoFitClass = (photo) => (photo.fuente ? "object-contain bg-[#f3efe8]" : "object-cover");

export const imageFitClass = (animal) => photoFitClass({ fuente: animal?.imagenFuente });
