// backend/scripts/import-catalog.js — npm run import-catalog --prefix backend [-- --aplicar] [--reemplazar]
// Fase 6 de la v0.11: copia las fichas de frontend/src/data a la colección `animals` de la base de datos
// de backend/.env (MONGO_URI). Sin --aplicar solo informa de lo que haría y no escribe nada.
//
// Antes de aplicarlo en producción: haz una copia con mongodump (docs/v0.11-plataforma-editorial.md,
// apartado 7) y pruébalo primero en una base de datos de pruebas.
const path = require('path');
const fs = require('fs/promises');
const readline = require('readline');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Animal = require('../models/Animal');
const Revision = require('../models/Revision');
const { loadCatalogTools, FRONTEND_DIR } = require('../catalog/tools');
const { planImport, verifyImported } = require('../catalog/importer');

const args = new Set(process.argv.slice(2));
const aplicar = args.has('--aplicar');
const reemplazar = args.has('--reemplazar');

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

async function readRepoFiles(tools, catalog) {
  const dataDir = path.join(FRONTEND_DIR, 'src', 'data');
  const files = new Map();
  for (const file of tools.renderFiles(catalog).keys()) {
    const text = await fs.readFile(path.join(dataDir, file), 'utf8').catch(() => null);
    // Git guarda los archivos con saltos LF; en Windows pueden salir con CRLF al hacer checkout.
    if (text !== null) files.set(file, text.replaceAll('\r\n', '\n'));
  }
  return files;
}

(async () => {
  if (!process.env.MONGO_URI) {
    console.error('Falta MONGO_URI en backend/.env.');
    process.exit(1);
  }
  const tools = await loadCatalogTools();
  const catalog = JSON.parse(JSON.stringify(await tools.buildCatalog()));   // como se guardará en Mongo
  const repoFiles = await readRepoFiles(tools, catalog);

  await mongoose.connect(process.env.MONGO_URI);
  try {
    const db = mongoose.connection.name;
    const existing = await Animal.collection.find({}).toArray();
    const publishedRevisions = await Revision.countDocuments({ estado: 'publicada', origen: null });
    const plan = planImport({ tools, catalog, repoFiles, existing, publishedRevisions, reemplazar });

    console.log(`Base de datos: ${db}`);
    console.log(`Catálogo de frontend/src/data: ${catalog.fichas.length} fichas en ${catalog.periodos.length} períodos.`);
    const { total, actuales, antiguos, editados } = plan.resumen;
    console.log(`Colección animals ahora: ${total} documentos (${actuales} con la forma de la v0.11, ${antiguos} antiguos, ${editados} editados desde el panel).`);

    if (!plan.ok) {
      console.error('\nNo se puede importar:');
      plan.problemas.forEach((p) => console.error(`- ${p}`));
      process.exitCode = 1;
      return;
    }
    console.log(`\nSe ${plan.borrar ? `borrarán ${plan.borrar} documentos y se ` : ''}insertarán ${plan.docs.length} fichas con versión 1.`);
    if (!aplicar) {
      console.log('Simulación: no se ha escrito nada. Para importar, repite con --aplicar.');
      return;
    }

    const answer = await ask(`Escribe el nombre de la base de datos (${db}) para confirmar: `);
    if (answer?.trim() !== db) {
      console.error('No coincide. No se ha cambiado nada.');
      process.exitCode = 1;
      return;
    }
    if (plan.borrar) await Animal.collection.deleteMany({});
    await Animal.collection.insertMany(plan.docs, { ordered: true });

    const imported = await Animal.find({}).lean();
    const distintos = verifyImported({ tools, docs: imported, repoFiles });
    if (imported.length !== plan.docs.length || distintos.length) {
      console.error(`\nComprobación fallida: ${imported.length} documentos en Mongo; archivos distintos: ${distintos.join(', ') || 'ninguno'}.`);
      console.error('Repite con --reemplazar para volver a importar, o restaura la copia de seguridad.');
      process.exitCode = 1;
      return;
    }
    console.log(`\nImportadas ${imported.length} fichas. Lo que hay en Mongo regenera los ${repoFiles.size} archivos idénticos.`);
    console.log('Desde ahora, los cambios en las fichas se hacen desde el panel (/admin), no a mano.');
  } finally {
    await mongoose.disconnect();
  }
})().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
