// backend/scripts/set-password.js — node backend/scripts/set-password.js
// Pone una contraseña nueva a una cuenta, para cuando no se recuerda y la web aún no tiene
// "he olvidado mi contraseña". Pide el correo y la contraseña en la terminal (sin mostrarla), la cifra
// con bcrypt como el registro y la guarda en la base de datos de backend/.env (MONGO_URI).
// La contraseña no sale nunca en pantalla, en el historial de la terminal ni en ningún archivo.
const path = require('path');
const readline = require('readline');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Un solo lector para todas las preguntas; con `hidden`, lo que se escribe no se ve.
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY });
let muted = false;
rl._writeToOutput = (text) => { if (!muted) rl.output.write(text); };
const lines = [];
const waiting = [];
rl.on('line', (line) => (waiting.length ? waiting.shift()(line) : lines.push(line)));
rl.on('close', () => { while (waiting.length) waiting.shift()(null); });

function ask(question, hidden = false) {
  process.stdout.write(question);
  muted = hidden;
  return new Promise((resolve) => {
    const done = (answer) => {
      muted = false;
      if (hidden) process.stdout.write('\n');
      if (answer === null) {
        console.error('\nNo se recibió respuesta. No se ha cambiado nada.');
        process.exit(1);
      }
      resolve(answer);
    };
    if (lines.length) done(lines.shift());
    else waiting.push(done);
  });
}

(async () => {
  if (!process.env.MONGO_URI) {
    console.error('Falta MONGO_URI en backend/.env.');
    process.exit(1);
  }
  const email = (await ask('Correo de la cuenta: ')).trim().toLowerCase();
  const password = await ask('Contraseña nueva (no se verá): ', true);
  const repeat = await ask('Repítela: ', true);
  rl.close();
  if (password !== repeat) {
    console.error('Las dos contraseñas no coinciden. No se ha cambiado nada.');
    process.exit(1);
  }
  if (password.length < 8) {
    console.error('Usa al menos 8 caracteres. No se ha cambiado nada.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);
  try {
    const user = await User.findOne({ email });
    if (!user) {
      console.error(`No hay ninguna cuenta con el correo ${email}. No se ha cambiado nada.`);
      process.exitCode = 1;
      return;
    }
    user.password = await bcrypt.hash(password, await bcrypt.genSalt(10));
    await user.save();
    console.log(`Contraseña cambiada para ${user.username} (${email}). Ya puedes entrar en la web y en /admin con ella.`);
  } finally {
    await mongoose.disconnect();
  }
})().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
