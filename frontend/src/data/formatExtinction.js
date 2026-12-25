// src/data/formatExtinction.js
// Fecha de extinción de una ficha en el idioma activo: { ma } → "hace 66 Ma"; { year } → "1936" o
// "1650 a. C." (año negativo). `dd` es la sección dinoDetail de las traducciones.
export const formatExtinction = ({ ma, year }, dd, language) => {
  if (ma !== undefined) return dd.extinctionMa.replace("{ma}", ma.toLocaleString(language));
  return year < 0
    ? dd.extinctionYearBC.replace("{year}", (-year).toLocaleString(language))
    : dd.extinctionYearAD.replace("{year}", String(year));
};
