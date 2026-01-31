const express = require('express');
const router = express.Router();
const bannerController = require('../controllers/bannerController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', bannerController.getAllBanners);

// Protected routes (Admin only)
router.post('/', auth, upload.single('image'), bannerController.createBanner);
router.put('/:id', auth, upload.single('image'), bannerController.updateBanner);
router.delete('/:id', auth, bannerController.deleteBanner);

module.exports = router;
