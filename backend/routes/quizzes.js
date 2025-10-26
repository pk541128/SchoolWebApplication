const express = require('express');
const db = require('../db');
const router = express.Router();

// Add a quiz to a course
router.post('/', (req, res) => {
  const { courseId, question, options, correctAnswer } = req.body;
  db.run(
    `INSERT INTO quizzes (courseId, question, options, correctAnswer) VALUES (?, ?, ?, ?)`,
    [courseId, question, JSON.stringify(options), correctAnswer],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID, courseId, question, options, correctAnswer });
    }
  );
});

// Get quizzes for a course
router.get('/course/:courseId', (req, res) => {
  const { courseId } = req.params;
  db.all(`SELECT * FROM quizzes WHERE courseId = ?`, [courseId], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    // parse options from string to array
    rows.forEach(row => (row.options = JSON.parse(row.options)));
    res.json(rows);
  });
});

module.exports = router;
