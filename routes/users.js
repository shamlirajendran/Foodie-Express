const express = require('express');
const router = express.Router();

let users = [];

router.post('/login', (req, res) => {
  const { name, phone, address } = req.body;
  const user = { id: Date.now(), name, phone, address };
  users.push(user);
  res.json(user);
});

router.get('/', (req, res) => {
  res.json(users);
});

module.exports = router;