const express = require('express');
const router = express.Router();
const dataController = require('../controllers/dataController');

// Route to get data from Oracle view
router.get('/data', dataController.getData);

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
