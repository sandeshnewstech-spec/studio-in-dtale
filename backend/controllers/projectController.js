const Project = require('../models/Project');
const fs = require('fs');
const path = require('path');

// Get all projects
exports.getAllProjects = async (req, res) => {
    try {
        const { category, featured } = req.query;
        const filter = { isActive: true };

        if (category) filter.category = category;
        if (featured === 'true') filter.isFeatured = true;

        const projects = await Project.find(filter)
            .populate('category', 'title slug')
            .sort({ createdAt: -1 });

        res.json(projects);
    } catch (error) {
        console.error('Get projects error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single project
exports.getProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate('category', 'title slug');

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        res.json(project);
    } catch (error) {
        console.error('Get project error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get project by slug
exports.getProjectBySlug = async (req, res) => {
    try {
        const project = await Project.findOne({ slug: req.params.slug })
            .populate('category', 'title slug');

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        res.json(project);
    } catch (error) {
        console.error('Get project by slug error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create project
exports.createProject = async (req, res) => {
    try {
        const { title, description, shortDescription, category, location, area, year, client, isFeatured } = req.body;

        if (!title || !description || !shortDescription || !category) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        if (!req.files || !req.files.thumbnail) {
            return res.status(400).json({ message: 'Please upload a thumbnail image' });
        }

        const thumbnailUrl = `/uploads/${req.files.thumbnail[0].filename}`;
        const images = req.files.gallery ? req.files.gallery.map(file => `/uploads/${file.filename}`) : [];

        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

        const project = new Project({
            title,
            description,
            shortDescription,
            category,
            thumbnailUrl,
            images,
            slug,
            location: location || '',
            area: area || '',
            year: year || '',
            client: client || '',
            isFeatured: isFeatured === 'true',
        });

        await project.save();
        await project.populate('category', 'title slug');
        res.status(201).json(project);
    } catch (error) {
        console.error('Create project error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update project
exports.updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, shortDescription, category, location, area, year, client, isFeatured, isActive } = req.body;

        const project = await Project.findById(id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Update thumbnail if provided
        if (req.files && req.files.thumbnail) {
            const oldThumbnailPath = path.join(__dirname, '..', project.thumbnailUrl);
            if (fs.existsSync(oldThumbnailPath)) {
                fs.unlinkSync(oldThumbnailPath);
            }
            project.thumbnailUrl = `/uploads/${req.files.thumbnail[0].filename}`;
        }

        // Update gallery images if provided
        if (req.files && req.files.gallery) {
            // Delete old gallery images
            project.images.forEach(imageUrl => {
                const imagePath = path.join(__dirname, '..', imageUrl);
                if (fs.existsSync(imagePath)) {
                    fs.unlinkSync(imagePath);
                }
            });
            project.images = req.files.gallery.map(file => `/uploads/${file.filename}`);
        }

        if (title) {
            project.title = title;
            project.slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        }
        if (description) project.description = description;
        if (shortDescription) project.shortDescription = shortDescription;
        if (category) project.category = category;
        if (location !== undefined) project.location = location;
        if (area !== undefined) project.area = area;
        if (year !== undefined) project.year = year;
        if (client !== undefined) project.client = client;
        if (isFeatured !== undefined) project.isFeatured = isFeatured === 'true';
        if (isActive !== undefined) project.isActive = isActive === 'true';

        await project.save();
        await project.populate('category', 'title slug');
        res.json(project);
    } catch (error) {
        console.error('Update project error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete project
exports.deleteProject = async (req, res) => {
    try {
        const { id } = req.params;
        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Delete thumbnail
        const thumbnailPath = path.join(__dirname, '..', project.thumbnailUrl);
        if (fs.existsSync(thumbnailPath)) {
            fs.unlinkSync(thumbnailPath);
        }

        // Delete gallery images
        project.images.forEach(imageUrl => {
            const imagePath = path.join(__dirname, '..', imageUrl);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        });

        await Project.findByIdAndDelete(id);
        res.json({ message: 'Project deleted successfully' });
    } catch (error) {
        console.error('Delete project error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
