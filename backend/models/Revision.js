const mongoose = require('mongoose');

// Cambio propuesto a una ficha (v0.11, docs/v0.11-plataforma-editorial.md, apartados 4 y 6).
// Guarda la ficha completa propuesta, no la diferencia: así cualquier versión se puede ver y
// volver a publicar. Una revisión publicada es también una entrada del historial público.
const ESTADOS = ['borrador', 'en_revision', 'publicada', 'rechazada'];

const sourceSchema = new mongoose.Schema({
  titulo: { type: String, required: true, trim: true },
  url: { type: String, required: true, trim: true, match: /^https?:\/\// },
}, { _id: false });

const revisionSchema = new mongoose.Schema({
  animalId: { type: Number, required: true, index: true },
  baseVersion: { type: Number, default: 0, min: 0 },   // versión publicada sobre la que se editó (0: ficha nueva)
  estado: { type: String, enum: ESTADOS, default: 'borrador', index: true },
  datos: {
    periodo: { type: String, required: true },        // archivo de período: "cretacico"…
    ficha: { type: mongoose.Schema.Types.Mixed, required: true },
    coords: { type: mongoose.Schema.Types.Mixed, default: null },
    articulos: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  resumen: { type: String, trim: true, maxlength: 300, default: '' },
  fuentes: { type: [sourceSchema], default: [] },
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  revisor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  autoaprobada: { type: Boolean, default: false },  // la aprobó su propio autor (proyecto con un solo admin)
  informe: { type: [mongoose.Schema.Types.Mixed], default: [] },  // errores del validador si se rechazó
  creadaEn: { type: Date, default: Date.now },
  publicadaEn: { type: Date, default: null },
  commit: { type: String, default: null },          // commit de GitHub con el que se publicó
  // Revisiones históricas, cargadas con backend/scripts/import-history.js: de dónde vienen ("v0.10") y
  // qué campos cambiaron, [{ campo, antes, despues }], para mostrarlos traducidos en la ficha.
  origen: { type: String, default: null },
  cambios: { type: [mongoose.Schema.Types.Mixed], default: [] },
}, { minimize: false, versionKey: false });

// Decisión de la v0.11: ninguna revisión se publica sin al menos una fuente y un resumen.
revisionSchema.pre('validate', function requireSourcesToPublish() {
  if (this.estado !== 'publicada') return;
  if (!this.fuentes.length) this.invalidate('fuentes', 'Una revisión publicada necesita al menos una fuente.');
  if (!this.resumen) this.invalidate('resumen', 'Una revisión publicada necesita un resumen del cambio.');
  if (!this.revisor) this.invalidate('revisor', 'Una revisión publicada necesita quien la aprobó.');
});

module.exports = mongoose.model('Revision', revisionSchema);
module.exports.ESTADOS = ESTADOS;
