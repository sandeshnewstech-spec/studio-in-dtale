const Contact = require('../models/Contact');

// Get contact details
exports.getContact = async (req, res) => {
    try {
        let contact = await Contact.findOne();

        // Create default if doesn't exist
        if (!contact) {
            contact = new Contact({
                email: 'studioindtale@gmail.com',
                phone: '+1 234 567 8900',
                address: '123 Design Street, City, Country',
                mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.53227026186!2d72.5254223!3d23.0409398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85a31eccc6db%3A0xa9352dcb0c71e3c4!2sSandesh%20News%20TV!5e0!3m2!1sen!2sin!4v1769146940638!5m2!1sen!2sin',
                workingHours: 'Mon - Fri: 9:00 AM - 6:00 PM',
            });
            await contact.save();
        }

        res.json(contact);
    } catch (error) {
        console.error('Get contact error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update contact details
exports.updateContact = async (req, res) => {
    try {
        const { email, phone, address, mapUrl, workingHours, socialMedia } = req.body;

        let contact = await Contact.findOne();

        if (!contact) {
            contact = new Contact();
        }

        if (email) contact.email = email;
        if (phone) contact.phone = phone;
        if (address) contact.address = address;
        if (mapUrl !== undefined) contact.mapUrl = mapUrl;
        if (workingHours) contact.workingHours = workingHours;
        if (socialMedia) contact.socialMedia = { ...contact.socialMedia, ...socialMedia };

        await contact.save();
        res.json(contact);
    } catch (error) {
        console.error('Update contact error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
