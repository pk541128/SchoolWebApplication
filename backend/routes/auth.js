const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const router = express.Router();

// Signup route
router.post('/signup', (req, res) => {
  const { name, email, password, role } = req.body;
  const passwordHash = bcrypt.hashSync(password, 8);

  db.run(
    `INSERT INTO users (name, email, passwordHash, role) VALUES (?, ?, ?, ?)`,
    [name, email, passwordHash, role],
    function(err) {
      if(err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID, name, email, role });
    }
  );
});

// Login route
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
    if (!user) return res.status(404).json({ error: 'User not found' });
    const valid = bcrypt.compareSync(password, user.passwordHash);
    if (!valid) return res.status(401).json({ error: 'Invalid password' });
    res.json({ id: user.id, name: user.name, role: user.role });
  });
});

module.exports = router;
