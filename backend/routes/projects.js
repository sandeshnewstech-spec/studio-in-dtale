const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', projectController.getAllProjects);
router.get('/:id', projectController.getProject);
router.get('/slug/:slug', projectController.getProjectBySlug);

// Protected routes (Admin only)
router.post('/', auth, upload.fields([
    { name: 'thumbnail', maxCount: 1 },
    { name: 'gallery', maxCount: 10 }
]), projectController.createProject);

router.put('/:id', auth, upload.fields([
    { name: 'thumbnail', maxCount: 1 },
    { name: 'gallery', maxCount: 10 }
]), projectController.updateProject);

router.delete('/:id', auth, projectController.deleteProject);

module.exports = router;
