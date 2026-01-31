const express = require('express');
const router = express.Router();
const aboutController = require('../controllers/aboutController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', aboutController.getAbout);

// Protected routes (Admin only)
router.put('/', auth, upload.single('image'), aboutController.updateAbout);

module.exports = router;
