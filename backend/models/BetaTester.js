const mongoose = require('mongoose');

// Persona que se apunta a la beta cerrada de la app de Android (/beta en la web). Google Play da acceso
// a la prueba cerrada por lista de correos: el responsable copia estos correos en Play Console. Solo
// se guarda lo necesario y se borran al terminar la beta (ver la política de privacidad).
const betaTesterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
  idioma: { type: String, enum: ['es', 'en', 'fr', 'it'], default: 'es' },
  anadido: { type: Boolean, default: false },   // ya está en la lista de Play Console
}, { timestamps: true });

module.exports = mongoose.model('BetaTester', betaTesterSchema);
