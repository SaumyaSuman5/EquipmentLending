const express = require('express');
const router = express.Router();
const db = require('../db');
const { v4: uuidv4 } = require('uuid');

router.get('/', (req, res) => {
  const { q, category, available } = req.query;
  let sql = 'SELECT * FROM equipment WHERE 1=1';
  const params = [];
  if (q) { sql += ' AND name LIKE ?'; params.push(`%${q}%`); }
  if (category) { sql += ' AND category=?'; params.push(category); }
  if (available !== undefined) { sql += ' AND available>0'; }
  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.get('/:id', (req, res) => {
  db.get('SELECT * FROM equipment WHERE id=?', [req.params.id], (err,row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  });
});

router.post('/', (req, res) => {
  const { name, category, condition, quantity } = req.body;
  const id = uuidv4();
  const available = quantity || 0;
  db.run('INSERT INTO equipment (id,name,category,"condition",quantity,available) VALUES (?,?,?,?,?,?)',
    [id,name,category,condition,quantity,available],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id, name, category, condition, quantity, available });
    });
});

router.put('/:id', (req, res) => {
  const { name, category, condition, quantity } = req.body;
  db.get('SELECT quantity,available FROM equipment WHERE id=?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Not found' });
    const diff = (quantity || row.quantity) - row.quantity;
    const available = Math.max(0, row.available + diff);
    db.run('UPDATE equipment SET name=?, category=?, "condition"=?, quantity=?, available=? WHERE id=?',
      [name, category, condition, quantity, available, req.params.id],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: req.params.id, name, category, condition, quantity, available });
      });
  });
});

router.delete('/:id', (req, res) => {
  db.run('DELETE FROM equipment WHERE id=?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: true });
  });
});

module.exports = router;
