// src/data/pangeaCoast.js
// Costas de public/pangea: { s, r } con cada anillo como lista plana de enteros (el primer punto y luego
// diferencias), en 1/s grados. Devuelve [[[lon, lat], …], …]. Ver scripts/build-paleogeography.mjs.
export function decodeRings({ s, r }) {
  return r.map((flat) => {
    const ring = [];
    let x = 0;
    let y = 0;
    for (let i = 0; i < flat.length; i += 2) {
      x += flat[i];
      y += flat[i + 1];
      ring.push([x / s, y / s]);
    }
    return ring;
  });
}
