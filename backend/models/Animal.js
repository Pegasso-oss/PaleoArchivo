const mongoose = require('mongoose');

// Ficha publicada del catálogo editorial (v0.11, docs/v0.11-plataforma-editorial.md, apartado 4).
// Es una entrada de catalog.json tal como la exporta frontend/scripts/catalog: la ficha con sus
// campos de hoy, sus coordenadas y sus artículos en los cuatro idiomas. Lo que se edita no es esto,
// sino una revisión (models/Revision.js); al publicarla se copia aquí y sube `version`.
const animalSchema = new mongoose.Schema({
  _id: { type: Number, required: true },           // el id actual de la ficha
  periodo: { type: String, required: true },       // el archivo de período: "cretacico"…
  orden: { type: Number, default: 0 },              // posición en su período, el orden de la web
  ficha: { type: mongoose.Schema.Types.Mixed, required: true },
  coords: { type: mongoose.Schema.Types.Mixed, default: null },
  articulos: { type: mongoose.Schema.Types.Mixed, default: {} },
  version: { type: Number, default: 1, min: 1 },
  publicadoEn: { type: Date, default: Date.now },
}, { minimize: false, versionKey: false });

module.exports = mongoose.model('Animal', animalSchema);
