const express = require('express');
const router = express.Router();
const restaurants = require('../data/restaurants');

router.get('/', (req, res) => {
  res.json({ ok: true, restaurants });
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const r = restaurants.find(x => x.id === id);
  if (!r) return res.status(404).json({ ok: false, error: 'Not found' });
  res.json({ ok: true, restaurant: r });
});

module.exports = router;
