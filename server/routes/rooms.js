// server/routes/rooms.js
const express = require('express');
const router = express.Router();

// Mock data – replace with real DB later
const rooms = [
  { id: 1, name: 'Deluxe Suite', price: 250, image: 'room1.jpg', description: 'Spacious suite with sea view.' },
  { id: 2, name: 'Executive Room', price: 180, image: 'room2.jpg', description: 'Elegant room with city skyline.' },
  { id: 3, name: 'Standard Room', price: 120, image: 'room3.jpg', description: 'Comfortable room for budget travelers.' }
];

router.get('/', (req, res) => {
  res.json(rooms);
});

module.exports = router;
