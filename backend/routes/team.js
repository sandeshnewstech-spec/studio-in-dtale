const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', teamController.getAllTeam);
router.get('/:id', teamController.getTeamMember);

// Protected routes (Admin only)
router.post('/', auth, upload.single('image'), teamController.createTeamMember);
router.put('/:id', auth, upload.single('image'), teamController.updateTeamMember);
router.delete('/:id', auth, teamController.deleteTeamMember);

module.exports = router;
