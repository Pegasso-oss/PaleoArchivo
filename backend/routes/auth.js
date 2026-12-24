const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');
const { checkAchievements } = require('./achievements');
const { loginLimit, registerLimit, passwordCheckLimit } = require('../middleware/rateLimit');
const { validId, shortText, MAX_ITEMS } = require('../utils/input');

// --- REGISTRO ---
// Avatar admitido: '' (el predeterminado), una URL https o una imagen PNG, JPG, GIF o WebP en base64
// de hasta ~500 KB (la web la reduce a 256 px antes de enviarla).
const AVATAR_DATA_URL = /^data:image\/(png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/;
const validAvatar = (value) => typeof value === 'string' && (
  value === ''
  || (/^https:\/\/[^\s"'<>]+$/.test(value) && value.length <= 2048)
  || (AVATAR_DATA_URL.test(value) && value.length <= 500 * 1024)
);

// Texto de un campo del cuerpo, o '' si falta o no es texto (un objeto como { $ne: null } no pasa).
const text = (value) => (typeof value === 'string' ? value.trim() : '');

router.post('/register', registerLimit, async (req, res) => {
  try {
    const username = text(req.body?.username);
    const email = text(req.body?.email).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!username || !email || !password) return res.status(400).json({ code: 'MISSING_FIELDS' });
    if (password.length < 6) return res.status(400).json({ code: 'PASSWORD_TOO_SHORT' });

    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ code: 'EMAIL_TAKEN' });

    let userByName = await User.findOne({ username });
    if (userByName) return res.status(400).json({ code: 'USERNAME_TAKEN' });

    user = new User({ username, email, password });
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);
    await user.save();

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
      if (err) throw err;
      res.json({ token, username: user.username, userId: user.id });
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

// --- LOGIN ---
router.post('/login', loginLimit, async (req, res) => {
  try {
    const identifier = text(req.body?.identifier);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!identifier || !password) return res.status(400).json({ code: 'LOGIN_NOT_FOUND' });
    let user = await User.findOne({
      $or: [{ email: identifier.toLowerCase() }, { username: identifier }]
    });

    if (!user) return res.status(400).json({ code: 'LOGIN_NOT_FOUND' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ code: 'WRONG_PASSWORD' });

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
      if (err) throw err;
      res.json({ token, username: user.username, userId: user.id, avatar: user.avatar || "" });
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

// --- OBTENER DATOS DE USUARIO ---
router.get('/user/:id', authMiddleware, async (req, res) => {
  try {
    if (req.user.id !== req.params.id) {
      return res.status(403).json({ code: 'FORBIDDEN' });
    }
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ code: 'USER_NOT_FOUND' });
    res.json(user);
  } catch (err) {
    console.error('Error en GET /user/:id -', err.message);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

// --- ACTUALIZAR PERFIL (bio, avatar, username, email) ---
router.put('/user/:id', authMiddleware, async (req, res) => {
  try {
    if (req.user.id !== req.params.id) {
      return res.status(403).json({ code: 'FORBIDDEN' });
    }

    const { bio, avatar } = req.body;
    // Solo texto: un objeto como { $ne: null } no llega a la búsqueda.
    const username = text(req.body?.username);
    const email = text(req.body?.email).toLowerCase();
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ code: 'USER_NOT_FOUND' });

    // Verificar que username/email no estén en uso por otro usuario
    if (username && username !== user.username) {
      const exists = await User.findOne({ username });
      if (exists) return res.status(400).json({ code: 'USERNAME_TAKEN' });
      user.username = username;
    }

    if (email && email !== user.email) {
      const exists = await User.findOne({ email });
      if (exists) return res.status(400).json({ code: 'EMAIL_TAKEN' });
      user.email = email;
    }

    if (bio !== undefined) {
      if (typeof bio !== 'string' || bio.length > 300) return res.status(400).json({ code: 'BIO_TOO_LONG' });
      user.bio = bio;
    }
    // Avatar: vacío, una dirección https o una imagen en base64 de tamaño razonable. Si no cambia, se
    // acepta tal cual (hay cuentas con avatares grandes de antes de este límite).
    if (avatar !== undefined && avatar !== user.avatar) {
      if (!validAvatar(avatar)) return res.status(400).json({ code: 'INVALID_AVATAR' });
      user.avatar = avatar;
    }

    await user.save();
    const updated = user.toObject();
    delete updated.password;
    res.json(updated);
  } catch (err) {
    console.error('Error en PUT /user/:id -', err.message);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

// --- CAMBIAR CONTRASEÑA ---
router.put('/user/:id/password', authMiddleware, passwordCheckLimit, async (req, res) => {
  try {
    if (req.user.id !== req.params.id) {
      return res.status(403).json({ code: 'FORBIDDEN' });
    }

    const { currentPassword, newPassword } = req.body;
    if (typeof currentPassword !== 'string' || typeof newPassword !== 'string' || !currentPassword || !newPassword) {
      return res.status(400).json({ code: 'MISSING_FIELDS' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ code: 'PASSWORD_TOO_SHORT' });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ code: 'USER_NOT_FOUND' });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ code: 'WRONG_CURRENT_PASSWORD' });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ ok: true });
  } catch (err) {
    console.error('Error en PUT /user/:id/password -', err.message);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

// --- BORRAR CUENTA ---
router.delete('/user/:id', authMiddleware, passwordCheckLimit, async (req, res) => {
  try {
    if (req.user.id !== req.params.id) {
      return res.status(403).json({ code: 'FORBIDDEN' });
    }

    const { password } = req.body;
    if (typeof password !== 'string' || !password) return res.status(400).json({ code: 'PASSWORD_REQUIRED' });

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ code: 'USER_NOT_FOUND' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ code: 'WRONG_PASSWORD' });

    await User.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error('Error en DELETE /user/:id -', err.message);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

// --- TOGGLE FAVORITOS ---
router.post('/favorites/add', authMiddleware, async (req, res) => {
  const { userId, dinoId } = req.body;

  if (req.user.id !== userId) {
    return res.status(403).json({ code: 'FORBIDDEN' });
  }
  if (!validId(dinoId)) return res.status(400).json({ code: 'INVALID_ID' });
  const nombre = shortText(req.body.nombre, 100) || String(dinoId);
  const dieta = shortText(req.body.dieta, 40);

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ code: 'USER_NOT_FOUND' });

    if (!user.history)      user.history      = [];
    if (!user.favorites)    user.favorites    = [];
    if (!user.notes)        user.notes        = [];
    if (!user.achievements) user.achievements = [];

    const dinoIdStr = String(dinoId);
    const existe = user.favorites.some(fav => fav.id === dinoIdStr);

    if (existe) {
      user.favorites = user.favorites.filter(fav => fav.id !== dinoIdStr);
    } else {
      if (user.favorites.length >= MAX_ITEMS) return res.status(400).json({ code: 'LIMIT_REACHED' });
      user.favorites.push({ id: dinoIdStr, nombre, dieta });
    }

    await user.save();
    const favDietas = {};
    user.favorites.forEach(f => { if (f.dieta) favDietas[f.dieta] = (favDietas[f.dieta] || 0) + 1; });
    const newAchievements = await checkAchievements(user, { favDietas });
    res.json({ favorites: user.favorites, newAchievements });
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

// --- TOP FAVORITOS GLOBAL ---
// Agrega todos los favoritos de todos los usuarios y devuelve los más populares
router.get('/top-favorites', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const result = await User.aggregate([
      { $unwind: "$favorites" },
      { $group: { _id: "$favorites.id", nombre: { $first: "$favorites.nombre" }, count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: limit },
      { $project: { _id: 0, id: "$_id", nombre: 1, count: 1 } }
    ]);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});


// --- RANKING SEMANAL: FICHAS MÁS VISITADAS ---
// Cuenta, para cada ficha, cuántas personas distintas con cuenta la abrieron en los últimos días (7 por
// defecto, como mucho 31), a partir de su historial. Agregado y sin nombres, como el top de favoritos.
router.get('/top-visited', async (req, res) => {
  try {
    const days = Math.min(Math.max(parseInt(req.query.days, 10) || 7, 1), 31);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const result = await User.aggregate([
      { $project: { history: 1 } },
      { $unwind: '$history' },
      { $match: { 'history.visitedAt': { $gte: since } } },
      { $group: { _id: { user: '$_id', animal: '$history.animalId' } } },
      { $group: { _id: '$_id.animal', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: limit },
      { $project: { _id: 0, id: '$_id', count: 1 } },
    ]);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

// --- HISTORIAL ---
router.post('/history/add', authMiddleware, async (req, res) => {
  const { userId, animalId } = req.body;
  if (req.user.id !== userId) return res.status(403).json({ code: 'FORBIDDEN' });
  if (!validId(animalId)) return res.status(400).json({ code: 'INVALID_ID' });
  const animalNombre = shortText(req.body.animalNombre, 100);
  const animalEra = shortText(req.body.animalEra, 40);
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ code: 'USER_NOT_FOUND' });

    if (!user.history)   user.history   = [];
    if (!user.favorites) user.favorites = [];
    if (!user.notes)     user.notes     = [];
    if (!user.achievements) user.achievements = [];
    const last = user.history[user.history.length - 1];
    if (!last || last.animalId !== String(animalId)) {
      user.history.push({ animalId: String(animalId), animalNombre, animalEra, visitedAt: new Date() });
      // Mantener máximo 50
      if (user.history.length > 50) user.history = user.history.slice(-50);
      await user.save();
    }

    const favDietas = {};
    user.favorites.forEach(f => { if (f.dieta) favDietas[f.dieta] = (favDietas[f.dieta] || 0) + 1; });
    const newAchievements = await checkAchievements(user, { favDietas });
    res.json({ history: user.history, newAchievements });
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

module.exports = router;