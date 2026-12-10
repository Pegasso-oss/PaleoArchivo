// src/data/imageFit.js
// Las imágenes de Wikimedia Commons (fichas con `imagenFuente`) son reconstrucciones o fotos de
// museo sobre fondo claro y con proporciones variadas: se muestran enteras. El resto llena el marco.
export const imageFitClass = (animal) =>
  animal?.imagenFuente ? "object-contain bg-[#f3efe8]" : "object-cover";
