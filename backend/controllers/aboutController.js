const About = require('../models/About');
const fs = require('fs');
const path = require('path');

// Get about us content
exports.getAbout = async (req, res) => {
    try {
        let about = await About.findOne();

        // Create default if doesn't exist
        if (!about) {
            about = new About({
                title: 'About Our Company',
                description: 'We are a leading interior and architecture design firm.',
                mission: 'To create beautiful and functional spaces.',
                vision: 'To be the most trusted design partner.',
                services: [
                    { title: 'Architecture Design', description: 'Architectural services include two interrelated but distinct endeavors.', icon: 'https://i0.wp.com/bhaavyainteriors.com/wp-content/uploads/2021/06/architect.png' },
                    { title: 'Interior Design', description: "Design with collaborative efforts to deliver the client's ultimate vision.", icon: 'https://i0.wp.com/bhaavyainteriors.com/wp-content/uploads/2021/06/interior-Copy.png' },
                    { title: 'Turnkey Projects', description: 'Complete E2E Interior Design model, which is also commonly known as Turnkey.', icon: 'https://i0.wp.com/bhaavyainteriors.com/wp-content/uploads/2021/06/turnkey.png' },
                    { title: 'Furniture Design', description: 'Furniture is an industrial or craft-based design used to support human activities.', icon: 'https://i0.wp.com/bhaavyainteriors.com/wp-content/uploads/2021/06/furniture-design.png' },
                    { title: 'AMC Services', description: 'AMC stands for Annual Maintenance Contract. We take care of all the things covered under AMC.', icon: 'https://i0.wp.com/bhaavyainteriors.com/wp-content/uploads/2021/06/amc.png' },
                    { title: 'MEP Design', description: 'MEP stands for "mechanical, electrical & plumbing." MEP engineering is the science & art of planning.', icon: 'https://i0.wp.com/bhaavyainteriors.com/wp-content/uploads/2021/06/mep-new.png' },
                    { title: 'Architecture Design', description: 'Architectural services include two interrelated but distinct endeavors.', icon: 'FaDraftingCompass' },
                    { title: 'Interior Design', description: "Design with collaborative efforts to deliver the client's ultimate vision.", icon: 'FaCouch' },
                    { title: 'Turnkey Projects', description: 'Complete E2E Interior Design model, which is also commonly known as Turnkey.', icon: 'FaKey' },
                    { title: 'Furniture Design', description: 'Furniture is an industrial or craft-based design used to support human activities.', icon: 'FaChair' },
                    { title: 'AMC Services', description: 'AMC stands for Annual Maintenance Contract. We take care of all the things covered under AMC.', icon: 'FaTools' },
                    { title: 'MEP Design', description: 'MEP stands for "mechanical, electrical & plumbing." MEP engineering is the science & art of planning.', icon: 'FaBolt' },
                    { title: '3D Modeling', description: 'It provides visualization which helps in making your development process more proficient.', icon: 'FaCube' },
                    { title: 'Artifacts', description: 'Artifact is the furnishing of a space with trending things that adds value to the ambience of your property.', icon: 'FaGem' }
                ]
            });
            await about.save();
        } else {
            // Ensure these 8 services always exist with checking content
            const expectedServices = [
                { title: 'Architecture Design', description: 'Architectural services include two interrelated but distinct endeavors.', icon: 'FaDraftingCompass' },
                { title: 'Interior Design', description: "Design with collaborative efforts to deliver the client's ultimate vision.", icon: 'FaCouch' },
                { title: 'Turnkey Projects', description: 'Complete E2E Interior Design model, which is also commonly known as Turnkey.', icon: 'FaKey' },
                { title: 'Furniture Design', description: 'Furniture is an industrial or craft-based design used to support human activities.', icon: 'FaChair' },
                { title: 'AMC Services', description: 'AMC stands for Annual Maintenance Contract. We take care of all the things covered under AMC.', icon: 'FaTools' },
                { title: 'MEP Design', description: 'MEP stands for "mechanical, electrical & plumbing." MEP engineering is the science & art of planning.', icon: 'FaBolt' },
                { title: '3D Modeling', description: 'It provides visualization which helps in making your development process more proficient.', icon: 'FaCube' },
                { title: 'Artifacts', description: 'Artifact is the furnishing of a space with trending things that adds value to the ambience of your property.', icon: 'FaGem' }
            ];

            // Check if we need to update (simplified: just force update if length mismatch or to be sure)
            if (about.services.length !== 8) {
                about.services = expectedServices;
                await about.save();
            }
        }

        res.json(about);
    } catch (error) {
        console.error('Get about error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update about us content
exports.updateAbout = async (req, res) => {
    try {
        const { title, description, mission, vision } = req.body;

        let about = await About.findOne();

        if (!about) {
            about = new About();
        }

        if (req.file) {
            // Delete old image if exists
            if (about.imageUrl) {
                const oldImagePath = path.join(__dirname, '..', about.imageUrl);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
            about.imageUrl = `/uploads/${req.file.filename}`;
        }

        if (title) about.title = title;
        if (description) about.description = description;
        if (mission) about.mission = mission;
        if (vision) about.vision = vision;
        if (req.body.homeTitle !== undefined) about.homeTitle = req.body.homeTitle;
        if (req.body.homeDescription !== undefined) about.homeDescription = req.body.homeDescription;

        if (req.body.services) {
            try {
                // parsing if stringified (common in FormData)
                about.services = typeof req.body.services === 'string' ? JSON.parse(req.body.services) : req.body.services;
            } catch (e) {
                console.error("Error parsing services:", e);
            }
        }

        await about.save();
        res.json(about);
    } catch (error) {
        console.error('Update about error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
