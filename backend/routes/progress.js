const express = require('express');
const db = require('../db');
const router = express.Router();

// Mark course as completed
router.post('/complete', (req, res) => {
  const { studentId, courseId, score } = req.body;
  db.run(`INSERT INTO progress (studentId, courseId, status, score) VALUES (?, ?, ?, ?)`,
    [studentId, courseId, 'completed', score || 0],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Course marked as completed" });
    }
  );
});

// Optional: get progress for a student
router.get('/student/:studentId', (req, res) => {
  const { studentId } = req.params;
  db.all(`SELECT * FROM progress WHERE studentId = ?`, [studentId], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;
