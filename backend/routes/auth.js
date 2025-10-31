const express = require('express');
const router = express.Router();
const db = require('../db');
const { v4: uuidv4 } = require('uuid');

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.get('SELECT id,name,email,role FROM users WHERE email=? AND password=?', [email, password], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const token = uuidv4();
    res.json({ token, user });
  });
});

router.post('/signup', (req, res) => {
  const { name, email, password, role } = req.body;
  const id = uuidv4();
  db.run('INSERT INTO users (id,name,email,password,role) VALUES (?,?,?,?,?)', [id, name, email, password, role || 'student'], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id, name, email, role: role || 'student' });
  });
});

module.exports = router;
