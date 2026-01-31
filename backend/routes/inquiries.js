const express = require('express');
const router = express.Router();
const inquiryController = require('../controllers/inquiryController');
const auth = require('../middleware/auth');

// Public routes
router.post('/', inquiryController.createInquiry);

// Protected routes (Admin only)
router.get('/', auth, inquiryController.getAllInquiries);
router.put('/:id', auth, inquiryController.updateInquiry);
router.delete('/:id', auth, inquiryController.deleteInquiry);

module.exports = router;
