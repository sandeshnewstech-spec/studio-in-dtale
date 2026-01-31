const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const auth = require('../middleware/auth');

// Public routes
router.get('/', contactController.getContact);

// Protected routes (Admin only)
router.post('/', auth, contactController.updateContact);
router.put('/', auth, contactController.updateContact);

module.exports = router;
