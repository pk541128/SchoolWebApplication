const express = require('express');
const db = require('../db');
const router = express.Router();

// Create a new course
router.post('/', (req, res) => {
  const { teacherId, title, description } = req.body;
  db.run(
    `INSERT INTO courses (teacherId, title, description) VALUES (?, ?, ?)`,
    [teacherId, title, description],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID, teacherId, title, description });
    }
  );
});

// Get courses by teacher
router.get('/teacher/:teacherId', (req, res) => {
  const { teacherId } = req.params;
  db.all(`SELECT * FROM courses WHERE teacherId = ?`, [teacherId], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

// Get all courses (for students)
router.get('/', (req, res) => {
  db.all(`SELECT * FROM courses`, [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;
