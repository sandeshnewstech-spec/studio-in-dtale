const Team = require('../models/Team');
const fs = require('fs');
const path = require('path');

// Get all team members
exports.getAllTeam = async (req, res) => {
    try {
        const team = await Team.find({ isActive: true }).sort({ order: 1 });
        res.json(team);
    } catch (error) {
        console.error('Get team error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single team member
exports.getTeamMember = async (req, res) => {
    try {
        const team = await Team.findById(req.params.id);
        if (!team) {
            return res.status(404).json({ message: 'Team member not found' });
        }
        res.json(team);
    } catch (error) {
        console.error('Get team member error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create team member
exports.createTeamMember = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload an image' });
        }

        const { name, designation, description, order } = req.body;

        if (!name || !designation || !description) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const team = new Team({
            name,
            designation,
            description,
            imageUrl: `/uploads/${req.file.filename}`,
            order: order || 0,
        });

        await team.save();
        res.status(201).json(team);
    } catch (error) {
        console.error('Create team member error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update team member
exports.updateTeamMember = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, designation, description, order, isActive } = req.body;

        const team = await Team.findById(id);
        if (!team) {
            return res.status(404).json({ message: 'Team member not found' });
        }

        if (req.file) {
            // Delete old image
            const oldImagePath = path.join(__dirname, '..', team.imageUrl);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
            team.imageUrl = `/uploads/${req.file.filename}`;
        }

        if (name) team.name = name;
        if (designation) team.designation = designation;
        if (description) team.description = description;
        if (order !== undefined) team.order = order;
        if (isActive !== undefined) team.isActive = isActive;

        await team.save();
        res.json(team);
    } catch (error) {
        console.error('Update team member error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete team member
exports.deleteTeamMember = async (req, res) => {
    try {
        const { id } = req.params;
        const team = await Team.findById(id);

        if (!team) {
            return res.status(404).json({ message: 'Team member not found' });
        }

        // Delete image file
        const imagePath = path.join(__dirname, '..', team.imageUrl);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        await Team.findByIdAndDelete(id);
        res.json({ message: 'Team member deleted successfully' });
    } catch (error) {
        console.error('Delete team member error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
