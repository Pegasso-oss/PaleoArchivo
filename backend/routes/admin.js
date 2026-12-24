const express  = require('express');
const router   = express.Router();
const adminAuth = require('../middleware/adminAuth');
const User     = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { ROLES, effectiveRole, hasRole } = require('../utils/roles');
const { adminLoginLimit } = require('../middleware/rateLimit');

// ── Login del panel ───────────────────────────────────────────────────────
// Se entra con la cuenta normal de PaleoArchivo; hace falta el rol editor o admin. El mismo mensaje
// para correo desconocido y contraseña errónea, para no revelar qué correos tienen cuenta.
router.post('/login', adminLoginLimit, async (req, res) => {
  try {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!email || !password) return res.status(401).json({ msg: 'Credenciales incorrectas' });

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ msg: 'Credenciales incorrectas' });
    }
    const rol = effectiveRole(user);
    if (!hasRole(rol, 'editor')) return res.status(403).json({ msg: 'Esta cuenta no tiene acceso al panel' });
    // Si es admin solo por ADMIN_EMAIL, el rol se guarda en la cuenta: así ADMIN_EMAIL se puede quitar
    // de Render y nadie que se registre después con ese correo hereda el panel.
    if (rol === 'admin' && user.rol !== 'admin') {
      user.rol = 'admin';
      user.isAdmin = true;
      await user.save();
    }

    const token = jwt.sign({ user: { id: user.id }, panel: true }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, rol, username: user.username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
});



// ── Estadísticas globales ─────────────────────────────────────────────────
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const users      = await User.countDocuments();
    const totalFavs  = await User.aggregate([{ $group: { _id: null, total: { $sum: { $size: "$favorites" } } } }]);
    const totalHist  = await User.aggregate([{ $group: { _id: null, total: { $sum: { $size: { $ifNull: ["$history", []] } } } } }]);
    const totalNotes = await User.aggregate([{ $group: { _id: null, total: { $sum: { $size: { $ifNull: ["$notes", []] } } } } }]);
    const totalSugg  = await User.aggregate([
      { $addFields: { suggestionsArr: { $cond: { if: { $isArray: "$suggestions" }, then: "$suggestions", else: [] } } } },
      { $group: { _id: null, total: { $sum: { $size: "$suggestionsArr" } } } }
    ]);

    // Animal más visitado
    const topAnimal = await User.aggregate([
      { $unwind: { path: "$history", preserveNullAndEmptyArrays: false } },
      { $group: { _id: "$history.animalId", nombre: { $first: "$history.animalNombre" }, count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    res.json({
      users,
      favorites:   totalFavs[0]?.total  || 0,
      history:     totalHist[0]?.total   || 0,
      notes:       totalNotes[0]?.total  || 0,
      suggestions: totalSugg[0]?.total   || 0,
      topAnimals:  topAnimal,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// ── Lista de usuarios ─────────────────────────────────────────────────────
router.get('/users', adminAuth, async (req, res) => {
  try {
    const { q = '', page = 1, limit = 20 } = req.query;
    // El texto buscado se escapa: es una búsqueda literal, no una expresión regular.
    const term = typeof q === 'string' ? q.slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';
    const filter = term ? { $or: [{ username: new RegExp(term, 'i') }, { email: new RegExp(term, 'i') }] } : {};
    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await User.countDocuments(filter);
    res.json({ users, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// ── Un usuario ────────────────────────────────────────────────────────────
router.get('/users/:id', adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ msg: 'No encontrado' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// ── Cambiar el rol de una cuenta ──────────────────────────────────────────
// Nadie cambia su propio rol, para que el último admin no pueda quedarse fuera del panel.
router.put('/users/:id/rol', adminAuth, async (req, res) => {
  try {
    const { rol } = req.body ?? {};
    if (!ROLES.includes(rol)) return res.status(400).json({ msg: `Rol no válido: usa ${ROLES.join(', ')}` });
    if (req.params.id === req.user.id) return res.status(400).json({ msg: 'No puedes cambiar tu propio rol' });
    const user = await User.findByIdAndUpdate(req.params.id, { rol, isAdmin: rol === 'admin' }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ msg: 'No encontrado' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// ── Logros de un usuario ──────────────────────────────────────────────────
router.get('/users/:id/achievements', adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('achievements username');
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// ── Añadir logro manualmente ──────────────────────────────────────────────
router.post('/users/:id/achievements', adminAuth, async (req, res) => {
  try {
    const { achievementId } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: 'No encontrado' });
    if (!user.achievements) user.achievements = [];
    if (user.achievements.some(a => a.id === achievementId))
      return res.status(400).json({ msg: 'Ya tiene ese logro' });
    user.achievements.push({ id: achievementId, unlockedAt: new Date() });
    await user.save();
    res.json(user.achievements);
  } catch (err) {
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// ── Quitar logro ──────────────────────────────────────────────────────────
router.delete('/users/:id/achievements/:achievementId', adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: 'No encontrado' });
    user.achievements = (user.achievements || []).filter(a => a.id !== req.params.achievementId);
    await user.save();
    res.json(user.achievements);
  } catch (err) {
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// ── Sugerencias ───────────────────────────────────────────────────────────
router.get('/suggestions', adminAuth, async (req, res) => {
  try {
    const docs = await User.find({
      $or: [
        { suggestions: { $type: 'array', $ne: [] } },
        { suggestions: { $type: 'number', $gt: 0 } },
      ]
    }).select('username email suggestions createdAt');

    // Normalizar: si suggestions es Number, convertir a metadata
    const users = docs.map(u => {
      const obj = u.toObject();
      if (!Array.isArray(obj.suggestions)) {
        obj._suggestionsLegacy = obj.suggestions || 0;
        obj.suggestions = [];
      }
      return obj;
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: 'Error de servidor' });
  }
});


// ── Actualizar estado de sugerencia ──────────────────────────────────────
router.put('/users/:id/suggestions/:suggId', adminAuth, async (req, res) => {
  try {
    const { estado } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: 'No encontrado' });
    const sugg = user.suggestions.id(req.params.suggId);
    if (!sugg) return res.status(404).json({ msg: 'Sugerencia no encontrada' });
    sugg.estado = estado;
    await user.save();
    res.json(user.suggestions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// ── Borrar sugerencia individual ──────────────────────────────────────────
router.delete('/users/:id/suggestions/:suggId', adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: 'No encontrado' });
    user.suggestions.pull({ _id: req.params.suggId });
    await user.save();
    res.json(user.suggestions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// ── Borrar usuario ────────────────────────────────────────────────────────
router.delete('/users/:id', adminAuth, async (req, res) => {
  try {
    if (req.params.id === req.user.id) return res.status(400).json({ msg: 'No puedes borrarte a ti mismo' });
    await User.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Usuario eliminado' });
  } catch (err) {
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

module.exports = router;