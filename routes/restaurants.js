const express = require('express');
const router = express.Router();
const { restaurants } = require('../data/mockData');

router.get('/', (req, res) => {
  res.json(restaurants);
});

router.get('/:id', (req, res) => {
  const restaurant = restaurants.find(r => r.id === parseInt(req.params.id));
  if (restaurant) {
    res.json(restaurant);
  } else {
    res.status(404).json({ message: 'Restaurant not found' });
  }
});

module.exports = router;