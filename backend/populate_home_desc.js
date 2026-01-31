const mongoose = require('mongoose');
const About = require('./models/About');
const dotenv = require('dotenv');
const path = require('path');

// Try to load env from current dir, else parent
dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/studio-in-dtale');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        console.log("Trying hardcoded localhost connection...");
        try {
            const conn = await mongoose.connect('mongodb://localhost:27017/studio-in-dtale');
            console.log(`MongoDB Connected (Fallback): ${conn.connection.host}`);
        } catch (e) {
            console.error("Fallback failed:", e);
            process.exit(1);
        }
    }
};

const updateHomeDescription = async () => {
    try {
        await connectDB();

        const homeDescription = `Studio In D-tale (stylized as Studio-In-Dtale) is an Ahmedabad-based multidisciplinary architecture and interior design studio, established in 2013. Led by founding partners Dhara Shah, Pooja Shah, and Birju Shah, the studio is known for its experimental, art-driven, and materially expressive approach to design.

With a growing portfolio of residential, commercial, hospitality, and retail projects, Studio In D-tale has emerged as one of the most influential design practices in India-consistently recognized by Architectural Digest India’s AD100 and other leading global design platforms.

The studio approaches every project as a bespoke spatial narrative, shaped by the client’s aspirations, cultural context, and an evolving design language rooted in material honesty and craft.`;

        const homeTitle = "Studio In D-tale";

        const about = await About.findOne();

        if (about) {
            about.homeTitle = homeTitle;
            about.homeDescription = homeDescription;
            await about.save();
            console.log('Successfully updated About document with Home Title and Description.');
        } else {
            console.log('No About document found to update. Creating one...');
            await About.create({
                title: 'About Our Company',
                description: 'We are a leading interior and architecture design firm.',
                homeTitle: homeTitle,
                homeDescription: homeDescription
            });
            console.log('Created new About document.');
        }

        process.exit();
    } catch (error) {
        console.error('Error updating data:', error);
        process.exit(1);
    }
};

updateHomeDescription();
