// server/routes/contact.js
const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  // In a real app you'd process the contact form here (e.g., send email)
  console.log('Contact form data:', req.body);
  res.json({ status: 'ok', message: 'Contact request received' });
});

module.exports = router;
