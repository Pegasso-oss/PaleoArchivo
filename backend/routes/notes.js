// backend/routes/notes.js
const express = require('express');
const router  = express.Router();
const authMiddleware = require('../middleware/auth');
const User = require('../models/User');
const { validId, shortText, MAX_ITEMS } = require('../utils/input');

// GET /api/auth/notes/:animalId — obtener nota de un animal
router.get('/:animalId', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ code: 'USER_NOT_FOUND' });

    const note = (user.notes || []).find(n => n.animalId === req.params.animalId);
    res.json({ text: note?.text || "", updatedAt: note?.updatedAt || null });
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

// PUT /api/auth/notes/:animalId — guardar o actualizar nota
router.put('/:animalId', authMiddleware, async (req, res) => {
  const { text } = req.body;
  const animalNombre = shortText(req.body.animalNombre, 100);
  if (!validId(req.params.animalId)) return res.status(400).json({ code: 'INVALID_ID' });
  if (typeof text !== 'string') return res.status(400).json({ code: 'NOTE_TEXT_REQUIRED' });
  if (text.length > 1000) return res.status(400).json({ code: 'NOTE_TOO_LONG' });

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ code: 'USER_NOT_FOUND' });

    if (!user.notes) user.notes = [];

    const idx = user.notes.findIndex(n => n.animalId === req.params.animalId);
    const now = new Date();

    if (text.trim() === "") {
      if (idx !== -1) user.notes.splice(idx, 1);
    } else if (idx !== -1) {
      user.notes[idx].text = text;
      user.notes[idx].animalNombre = animalNombre || user.notes[idx].animalNombre || "";
      user.notes[idx].updatedAt = now;
    } else {
      if (user.notes.length >= MAX_ITEMS) return res.status(400).json({ code: 'LIMIT_REACHED' });
      user.notes.push({ animalId: req.params.animalId, animalNombre: animalNombre || "", text, updatedAt: now });
    }

    await user.save();
    res.json({ text, updatedAt: now });
  } catch (err) {
    console.error(err);
    res.status(500).json({ code: 'SERVER_ERROR' });
  }
});

module.exports = router;