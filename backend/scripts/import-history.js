// backend/scripts/import-history.js — npm run import-history --prefix backend [-- --aplicar]
// Carga las correcciones de la v0.10 (backend/catalog/v010-corrections.json) como historial público de
// cada ficha, en la base de datos de backend/.env (MONGO_URI). Sin --aplicar solo informa.
// Necesita el catálogo ya importado (npm run import-catalog) y una cuenta admin, que figura como autora.
const path = require('path');
const readline = require('readline');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Animal = require('../models/Animal');
const Revision = require('../models/Revision');
const User = require('../models/User');
const { loadCatalogTools } = require('../catalog/tools');
const { catalogFromDocs } = require('../catalog/service');
const { ORIGIN, buildHistoryRevisions } = require('../catalog/history');
const { correcciones } = require('../catalog/v010-corrections.json');

const aplicar = process.argv.includes('--aplicar');

// La respuesta se lee con un lector abierto desde el principio: si llega por una tubería, la entrada
// puede terminar antes de que se haga la pregunta.
const answers = [];
const waiting = [];
if (aplicar) {
  const rl = readline.createInterface({ input: process.stdin });
  rl.on('line', (line) => (waiting.length ? waiting.shift()(line) : answers.push(line)));
  rl.on('close', () => { while (waiting.length) waiting.shift()(null); answers.push(null); });
}
function ask(question) {
  process.stdout.write(question);
  return new Promise((resolve) => {
    if (answers.length) resolve(answers.shift());
    else waiting.push(resolve);
  }).finally(() => process.stdin.pause());
}

async function findAuthor() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (email) {
    const user = await User.findOne({ email });
    if (user) return user;
  }
  return User.findOne({ $or: [{ rol: 'admin' }, { isAdmin: true }] });
}

(async () => {
  if (!process.env.MONGO_URI) {
    console.error('Falta MONGO_URI en backend/.env.');
    process.exit(1);
  }
  const tools = await loadCatalogTools();
  await mongoose.connect(process.env.MONGO_URI);
  try {
    const db = mongoose.connection.name;
    console.log(`Base de datos: ${db}`);
    const docs = await Animal.find({}).lean();
    if (!docs.length) {
      console.error('La colección animals está vacía: importa antes el catálogo (npm run import-catalog).');
      process.exitCode = 1;
      return;
    }
    const already = await Revision.countDocuments({ origen: ORIGIN });
    if (already) {
      console.error(`El historial de la v0.10 ya está cargado (${already} revisiones). No se ha cambiado nada.`);
      process.exitCode = 1;
      return;
    }
    const author = await findAuthor();
    if (!author) {
      console.error('No hay ninguna cuenta admin (ADMIN_EMAIL o rol admin) para figurar como autora.');
      process.exitCode = 1;
      return;
    }

    const { revisions, skipped } = buildHistoryRevisions({ corrections: correcciones, catalog: catalogFromDocs(tools, docs), autorId: author._id });
    console.log(`Correcciones de la v0.10: ${correcciones.length} fichas. Se cargarán ${revisions.length} revisiones publicadas, con ${author.username} como autora.`);
    skipped.forEach(({ animalId, motivo }) => console.log(`- Se salta la ficha ${animalId}: ${motivo}.`));
    console.log(`Ejemplo: ${revisions[0]?.resumen}`);
    if (!aplicar) {
      console.log('Simulación: no se ha escrito nada. Para cargarlas, repite con --aplicar.');
      return;
    }

    const answer = await ask(`Escribe el nombre de la base de datos (${db}) para confirmar: `);
    if (answer?.trim() !== db) {
      console.error('No coincide. No se ha cambiado nada.');
      process.exitCode = 1;
      return;
    }
    // Pasan por el modelo para comprobar lo que exige una revisión publicada (fuente, resumen y revisor).
    const inserted = await Revision.insertMany(revisions, { ordered: true });
    console.log(`\nCargadas ${inserted.length} revisiones. Cada ficha corregida muestra ahora su "Historial de cambios".`);
  } finally {
    await mongoose.disconnect();
  }
})().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
