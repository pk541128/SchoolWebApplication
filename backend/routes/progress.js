const express = require('express');
const db = require('../db');
const router = express.Router();

// Mark course as completed
router.post('/complete', (req, res) => {
  const { studentId, courseId, score } = req.body;
  db.run(
    `INSERT INTO progress (studentId, courseId, status, score) VALUES (?, ?, ?, ?)`,
    [studentId, courseId, score || 0, score || 0],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Course marked as completed" });
    }
  );
});

module.exports = router;
