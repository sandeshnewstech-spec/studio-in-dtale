const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Category = require('../models/Category');
const Project = require('../models/Project');
const Banner = require('../models/Banner');

const bannersData = [
    {
        title: 'Elevate Your Living Space',
        imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80',
        order: 1,
        isActive: true
    },
    {
        title: 'Modern Minimalist Design',
        imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
        order: 2,
        isActive: true
    },
    {
        title: 'Luxury Architecture',
        imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
        order: 3,
        isActive: true
    }
];

const categoriesData = [
    {
        title: 'Living Room',
        description: 'Modern and comfortable living spaces for family and relaxation.',
        imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
        order: 1
    },
    {
        title: 'Bedroom',
        description: 'Serene and stylish bedroom designs for ultimate comfort.',
        imageUrl: 'https://images.unsplash.com/photo-1616594039964-40891a90c30f?w=800&q=80',
        order: 2
    },
    {
        title: 'Kitchen',
        description: 'Functional and aesthetic kitchens for culinary excellence.',
        imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80',
        order: 3
    },
    {
        title: 'Home Office',
        description: 'Productive and ergonomic workspaces at home.',
        imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
        order: 4
    },
    {
        title: 'Bathroom',
        description: 'Luxurious and spa-like bathroom interiors.',
        imageUrl: 'https://images.unsplash.com/photo-1552321554-5fbf941264ee?w=800&q=80',
        order: 5
    }
];

const projectsData = [
    {
        title: 'Urban Loft Living',
        categoryTitle: 'Living Room',
        shortDescription: 'A contemporary loft with industrial elements and warm tones.',
        description: 'This urban loft project features high ceilings, exposed brick walls, and large windows. The design focuses on creating a cozy yet open atmosphere using a neutral color palette with pops of warm textures. We utilized custom furniture to maximize the space and created distinct zones for lounging and dining.',
        location: 'New York, NY',
        area: '1,200 sq ft',
        year: '2023',
        client: 'Private Client',
        isFeatured: true,
        thumbnailUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
            'https://images.unsplash.com/photo-1600121848599-7783704612c5?w=800&q=80',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'
        ]
    },
    {
        title: 'Minimalist Scandinavian Living',
        categoryTitle: 'Living Room',
        shortDescription: 'Clean lines and bright spaces inspired by Nordic design.',
        description: 'A minimalist approach with white walls, light wood flooring, and functional furniture. The goal was to create a calm and decluttered environment. Features include a modular sofa, abstract art pieces, and plenty of natural light.',
        location: 'Stockholm, Sweden',
        area: '950 sq ft',
        year: '2022',
        client: 'Erik & Anna',
        isFeatured: false,
        thumbnailUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
            'https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=800&q=80'
        ]
    },
    {
        title: 'Zen Master Bedroom',
        categoryTitle: 'Bedroom',
        shortDescription: 'A peaceful retreat featuring natural materials and soft lighting.',
        description: 'Designed as a sanctuary for rest, this bedroom uses Japanese-inspired elements. Low-profile furniture, rice paper lamps, and a soothing color scheme create a zen atmosphere. A connecting ensuite bathroom completes the suite.',
        location: 'Kyoto, Japan',
        area: '450 sq ft',
        year: '2023',
        client: 'Tanaka Family',
        isFeatured: true,
        thumbnailUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80',
            'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=80'
        ]
    },
    {
        title: 'Modern Farmhouse Kitchen',
        categoryTitle: 'Kitchen',
        shortDescription: 'Rustic charm meets modern convenience.',
        description: 'This kitchen renovation combines rustic wooden beams with modern shaker cabinets and stainless steel appliances. A large central island serves as the focal point for family gatherings.',
        location: 'Austin, TX',
        area: '350 sq ft',
        year: '2023',
        client: 'Smith Residence',
        isFeatured: true,
        thumbnailUrl: 'https://images.unsplash.com/photo-1556910103-1c02745a30bf?w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1556910103-1c02745a30bf?w=800&q=80',
            'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80'
        ]
    },
    {
        title: 'Corporate Executive Office',
        categoryTitle: 'Home Office',
        shortDescription: 'Sleek and professional workspace design.',
        description: 'Designed for a tech executive, this home office maximizes productivity with a custom desk, ergonomic seating, and integrated smart technology. Soundproofing and efficient lighting were key priorities.',
        location: 'San Francisco, CA',
        area: '200 sq ft',
        year: '2024',
        client: 'Tech Startup CEO',
        isFeatured: false,
        thumbnailUrl: 'https://images.unsplash.com/photo-1497215842964-222b430dc0a8?w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1497215842964-222b430dc0a8?w=800&q=80',
            'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80'
        ]
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('✅ Connected to database');

        // Clear existing data
        await Category.deleteMany({});
        await Project.deleteMany({});
        await Banner.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // Insert Banners
        await Banner.insertMany(bannersData);
        console.log('✓ Created banners');

        // Insert Categories
        const createdCategories = [];
        for (const catData of categoriesData) {
            // Generate slug
            const slug = catData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            const category = await Category.create({ ...catData, slug });
            createdCategories.push(category);
            console.log(`✓ Created category: ${category.title}`);
        }

        // Map category titles to IDs
        const categoryMap = {};
        createdCategories.forEach(cat => {
            categoryMap[cat.title] = cat._id;
        });

        // Insert Projects
        for (const projData of projectsData) {
            const { categoryTitle, ...projectFields } = projData;
            const categoryId = categoryMap[categoryTitle];

            if (categoryId) {
                // Generate slug
                const slug = projectFields.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                await Project.create({
                    ...projectFields,
                    category: categoryId,
                    slug
                });
                console.log(`✓ Created project: ${projectFields.title}`);
            } else {
                console.warn(`! Category not found for project: ${projectFields.title}`);
            }
        }

        console.log('✨ Seeding completed successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();
