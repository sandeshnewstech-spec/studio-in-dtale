const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    shortDescription: {
        type: String,
        required: true,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true,
    },
    thumbnailUrl: {
        type: String,
        required: true,
    },
    images: [{
        type: String,
    }],
    slug: {
        type: String,
        required: true,
        unique: true,
    },
    location: {
        type: String,
        default: '',
    },
    area: {
        type: String,
        default: '',
    },
    year: {
        type: String,
        default: '',
    },
    client: {
        type: String,
        default: '',
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    isFeatured: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

// Generate slug from title before saving
projectSchema.pre('save', function (next) {
    if (this.isModified('title') && !this.slug) {
        this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    }
    next();
});

module.exports = mongoose.model('Project', projectSchema);
