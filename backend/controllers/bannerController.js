const Banner = require('../models/Banner');
const fs = require('fs');
const path = require('path');

// Get all banners
exports.getAllBanners = async (req, res) => {
    try {
        const banners = await Banner.find({ isActive: true }).sort({ order: 1 });
        res.json(banners);
    } catch (error) {
        console.error('Get banners error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create banner
exports.createBanner = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload an image' });
        }

        const imageUrl = `/uploads/${req.file.filename}`;
        const { title, order } = req.body;

        const banner = new Banner({
            imageUrl,
            title: title || '',
            order: order || 0,
        });

        await banner.save();
        res.status(201).json(banner);
    } catch (error) {
        console.error('Create banner error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update banner
exports.updateBanner = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, order, isActive } = req.body;

        const banner = await Banner.findById(id);
        if (!banner) {
            return res.status(404).json({ message: 'Banner not found' });
        }

        if (req.file) {
            // Delete old image
            const oldImagePath = path.join(__dirname, '..', banner.imageUrl);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
            banner.imageUrl = `/uploads/${req.file.filename}`;
        }

        if (title !== undefined) banner.title = title;
        if (order !== undefined) banner.order = order;
        if (isActive !== undefined) banner.isActive = isActive;

        await banner.save();
        res.json(banner);
    } catch (error) {
        console.error('Update banner error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete banner
exports.deleteBanner = async (req, res) => {
    try {
        const { id } = req.params;
        const banner = await Banner.findById(id);

        if (!banner) {
            return res.status(404).json({ message: 'Banner not found' });
        }

        // Delete image file
        const imagePath = path.join(__dirname, '..', banner.imageUrl);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        await Banner.findByIdAndDelete(id);
        res.json({ message: 'Banner deleted successfully' });
    } catch (error) {
        console.error('Delete banner error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
