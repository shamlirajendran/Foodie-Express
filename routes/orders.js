const express = require('express');
const router = express.Router();

let orders = [];

router.post('/', (req, res) => {
  const order = {
    id: Date.now(),
    ...req.body,
    timestamp: new Date().toISOString(),
    status: 'Order Placed'
  };
  orders.unshift(order);
  res.status(201).json(order);
});

router.get('/', (req, res) => {
  res.json(orders);
});

router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

module.exports = router;