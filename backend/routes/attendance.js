// backend/routes/attendance.js
const express = require('express');
const db = require('../db');
const router = express.Router();

// Mark attendance
router.post('/attendance', (req, res) => {
  const { userId, status } = req.body;
  const date = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  db.run(
    `INSERT OR REPLACE INTO attendance (userId, date, status) VALUES (?, ?, ?)`,
    [userId, date, status],
    function (err) {
      if (err) return res.status(500).json({ error: 'Error marking attendance' });
      res.json({ message: 'Attendance marked' });
    }
  );
});

// View personal attendance
router.get('/attendance/:userId', (req, res) => {
  const userId = req.params.userId;
  db.all(`SELECT date, status FROM attendance WHERE userId = ? ORDER BY date DESC`, [userId], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Error fetching attendance' });
    res.json(rows);
  });
});

module.exports = router;
