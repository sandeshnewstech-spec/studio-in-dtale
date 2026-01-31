const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    mapUrl: {
        type: String,
        default: '',
    },
    workingHours: {
        type: String,
        default: 'Mon - Fri: 9:00 AM - 6:00 PM',
    },
    socialMedia: {
        facebook: { type: String, default: '' },
        instagram: { type: String, default: '' },
        twitter: { type: String, default: '' },
        linkedin: { type: String, default: '' },
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Contact', contactSchema);
