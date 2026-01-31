const Category = require('../models/Category');
const Project = require('../models/Project');
const fs = require('fs');
const path = require('path');

// Get all categories
exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find({ isActive: true }).sort({ order: 1 });
        res.json(categories);
    } catch (error) {
        console.error('Get categories error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single category
exports.getCategory = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }
        res.json(category);
    } catch (error) {
        console.error('Get category error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create category
exports.createCategory = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload an image' });
        }

        const { title, description, order } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Please provide title' });
        }

        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

        const category = new Category({
            title,
            description: description || '',
            imageUrl: `/uploads/${req.file.filename}`,
            slug,
            order: order || 0,
        });

        await category.save();
        res.status(201).json(category);
    } catch (error) {
        console.error('Create category error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update category
exports.updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, order, isActive } = req.body;

        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        if (req.file) {
            // Delete old image
            const oldImagePath = path.join(__dirname, '..', category.imageUrl);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
            category.imageUrl = `/uploads/${req.file.filename}`;
        }

        if (title) {
            category.title = title;
            category.slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        }
        if (description !== undefined) category.description = description;
        if (order !== undefined) category.order = order;
        if (isActive !== undefined) category.isActive = isActive;

        await category.save();
        res.json(category);
    } catch (error) {
        console.error('Update category error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete category
exports.deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        // Check if category has projects
        const projectCount = await Project.countDocuments({ category: id });
        if (projectCount > 0) {
            return res.status(400).json({
                message: `Cannot delete category. It has ${projectCount} project(s). Please delete or reassign the projects first.`
            });
        }

        // Delete image file
        const imagePath = path.join(__dirname, '..', category.imageUrl);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        await Category.findByIdAndDelete(id);
        res.json({ message: 'Category deleted successfully' });
    } catch (error) {
        console.error('Delete category error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
