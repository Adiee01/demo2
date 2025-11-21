const express = require('express');
const router = express.Router();

// Session-based login for demo mode
router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ ok: false, error: 'Email and password required' });
  // Demo: accept any password for a given email. In production, validate against DB + hashed password.
  const name = (email.split('@')[0] || '').replace(/[\.\d_-]+/g, ' ').trim() || 'User';
  req.session.user = { name: name.charAt(0).toUpperCase() + name.slice(1), email };
  res.json({ ok: true, user: req.session.user });
});

router.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ ok: false, error: 'Failed to logout' });
    res.clearCookie('connect.sid');
    res.json({ ok: true });
  });
});

router.get('/me', (req, res) => {
  if (req.session && req.session.user) return res.json({ ok: true, user: req.session.user });
  res.status(401).json({ ok: false, error: 'Not authenticated' });
});

module.exports = router;
