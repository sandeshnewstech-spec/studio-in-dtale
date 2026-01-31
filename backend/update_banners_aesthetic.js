const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(async () => {
        console.log('Connected to MongoDB');

        // Define Banner Schema (simplified for update)
        const bannerSchema = new mongoose.Schema({
            title: String,
            description: String,
            imageUrl: String,
            link: String
        });

        // Check if model exists, otherwise define it
        const Banner = mongoose.models.Banner || mongoose.model('Banner', bannerSchema);

        // Delete existing banners
        await Banner.deleteMany({});
        console.log('Cleared existing banners');

        // Create new aesthetic banners
        const newBanners = [
            {
                title: "Modern Minimalist Living",
                description: "Experience the perfect blend of comfort and style with our modern minimalist designs.",
                imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=2500&q=90",
                link: "/projects"
            },
            {
                title: "Luxury Interior Spaces",
                description: "Transform your home into a sanctuary of luxury and elegance.",
                imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-1.2.1&auto=format&fit=crop&w=2500&q=90",
                link: "/services"
            },
            {
                title: "Kitchen & Dining Excellence",
                description: "Functional meets beautiful in our award-winning kitchen designs.",
                imageUrl: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-1.2.1&auto=format&fit=crop&w=2500&q=90",
                link: "/contact"
            }
        ];

        await Banner.insertMany(newBanners);
        console.log('Added 3 new aesthetic banners');

        mongoose.connection.close();
    })
    .catch(err => {
        console.error('Error:', err);
        process.exit(1);
    });
