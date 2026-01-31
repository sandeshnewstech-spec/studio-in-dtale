const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String,
        default: '',
    },
    mission: {
        type: String,
        default: '',
    },
    vision: {
        type: String,
        default: '',
    },
    homeTitle: {
        type: String,
        default: '',
    },
    homeDescription: {
        type: String,
        default: '',
    },
    services: [{
        title: String,
        description: String,
        icon: String
    }],
}, {
    timestamps: true,
});

module.exports = mongoose.model('About', aboutSchema);
