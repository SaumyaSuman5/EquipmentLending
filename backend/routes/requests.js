const express = require('express');
const router = express.Router();
const db = require('../db');
const { v4: uuidv4 } = require('uuid');

// Create borrow request with server-side overlap check:
router.post('/', (req, res) => {
  const { user_id, equipment_id, quantity, start_date, end_date } = req.body;
  const id = uuidv4();
  const created_at = new Date().toISOString();

  if (!user_id || !equipment_id || !quantity) {
    return res.status(400).json({ error: 'user_id, equipment_id and quantity are required' });
  }

  db.get('SELECT quantity FROM equipment WHERE id=?', [equipment_id], (err, eq) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!eq) return res.status(404).json({ error: 'Equipment not found' });

    const sql = `
      SELECT SUM(quantity) as reserved
      FROM requests
      WHERE equipment_id = ?
        AND status = 'approved'
        AND (
          (start_date <= ? AND end_date >= ?)
          OR (start_date <= ? AND end_date >= ?)
          OR (start_date >= ? AND end_date <= ?)
        )
    `;
    db.get(sql, [equipment_id, end_date, start_date, end_date, end_date, start_date, end_date], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      const reserved = row?.reserved || 0;
      const totalAfter = reserved + Number(quantity);
      if (totalAfter > eq.quantity) {
        return res.status(400).json({ error: 'Requested quantity would cause overlap beyond total equipment quantity for the selected period' });
      }
      db.run('INSERT INTO requests (id,user_id,equipment_id,quantity,start_date,end_date,status,created_at) VALUES (?,?,?,?,?,?,?,?)',
        [id,user_id,equipment_id,quantity,start_date,end_date,'pending',created_at], function(err) {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ id, user_id, equipment_id, quantity, start_date, end_date, status: 'pending' });
        });
    });
  });
});

router.get('/', (req, res) => {
  const { user_id } = req.query;
  let sql = 'SELECT r.*, u.name as user_name, e.name as equipment_name FROM requests r LEFT JOIN users u ON r.user_id=u.id LEFT JOIN equipment e ON r.equipment_id=e.id WHERE 1=1';
  const params = [];
  if (user_id) { sql += ' AND r.user_id=?'; params.push(user_id); }
  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post('/:id/approve', (req, res) => {
  const { approver_id } = req.body;
  const id = req.params.id;
  db.get('SELECT * FROM requests WHERE id=?', [id], (err, reqRow) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!reqRow) return res.status(404).json({ error: 'Request not found' });
    if (reqRow.status !== 'pending') return res.status(400).json({ error: 'Only pending requests can be approved' });

    db.get('SELECT quantity,available FROM equipment WHERE id=?', [reqRow.equipment_id], (err, eq) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!eq) return res.status(404).json({ error: 'Equipment not found' });

      const sql = `
        SELECT SUM(quantity) as reserved
        FROM requests
        WHERE equipment_id = ?
          AND status = 'approved'
          AND (
            (start_date <= ? AND end_date >= ?)
            OR (start_date <= ? AND end_date >= ?)
            OR (start_date >= ? AND end_date <= ?)
          )
      `;
      db.get(sql, [reqRow.equipment_id, reqRow.end_date, reqRow.start_date, reqRow.end_date, reqRow.end_date, reqRow.start_date, reqRow.end_date], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        const reserved = row?.reserved || 0;
        const totalAfter = reserved + Number(reqRow.quantity);
        if (totalAfter > eq.quantity) {
          return res.status(400).json({ error: 'Approving would cause overlap beyond total equipment quantity for the selected period' });
        }

        const newAvailable = Math.max(0, eq.available - reqRow.quantity);
        db.run('UPDATE equipment SET available=? WHERE id=?', [newAvailable, reqRow.equipment_id], function(err) {
          if (err) return res.status(500).json({ error: err.message });
          db.run('UPDATE requests SET status=?, approver_id=? WHERE id=?', ['approved', approver_id, id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id, status: 'approved' });
          });
        });
      });
    });
  });
});

router.post('/:id/reject', (req, res) => {
  const { approver_id, reason } = req.body;
  const id = req.params.id;
  db.run('UPDATE requests SET status=?, approver_id=? WHERE id=?', ['rejected', approver_id, id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id, status: 'rejected' });
  });
});

router.post('/:id/return', (req, res) => {
  const id = req.params.id;
  const returned_at = new Date().toISOString();
  db.get('SELECT * FROM requests WHERE id=?', [id], (err, reqRow) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!reqRow) return res.status(404).json({ error: 'Request not found' });
    if (reqRow.status !== 'approved') return res.status(400).json({ error: 'Only approved requests can be returned' });
    db.get('SELECT available FROM equipment WHERE id=?', [reqRow.equipment_id], (err, eq) => {
      if (err) return res.status(500).json({ error: err.message });
      const newAvailable = eq.available + reqRow.quantity;
      db.run('UPDATE equipment SET available=? WHERE id=?', [newAvailable, reqRow.equipment_id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        db.run('UPDATE requests SET status=?, returned_at=? WHERE id=?', ['returned', returned_at, id], function(err) {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ id, status: 'returned' });
        });
      });
    });
  });
});

module.exports = router;
