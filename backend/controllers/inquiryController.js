const Inquiry = require('../models/Inquiry');
const { sendEmail } = require('../config/email');

// Get all inquiries (Admin only)
exports.getAllInquiries = async (req, res) => {
    try {
        const inquiries = await Inquiry.find().sort({ createdAt: -1 });
        res.json(inquiries);
    } catch (error) {
        console.error('Get inquiries error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create inquiry (Public)
exports.createInquiry = async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        if (!name || !email || !phone || !message) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const inquiry = new Inquiry({
            name,
            email,
            phone,
            subject: subject || 'General Inquiry',
            message,
        });

        await inquiry.save();

        // Send email to admin
        const adminEmailHtml = `
      <h2>New Inquiry Received</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Subject:</strong> ${subject || 'General Inquiry'}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
      <hr>
      <p><small>Received on: ${new Date().toLocaleString()}</small></p>
    `;

        await sendEmail(
            process.env.ADMIN_EMAIL || 'admin@example.com',
            `New Inquiry from ${name}`,
            adminEmailHtml
        );

        // Send confirmation email to user
        const userEmailHtml = `
      <h2>Thank you for contacting us!</h2>
      <p>Dear ${name},</p>
      <p>We have received your inquiry and will get back to you as soon as possible.</p>
      <p><strong>Your Message:</strong></p>
      <p>${message}</p>
      <hr>
      <p>Best regards,<br>STUDIO IN D-TALE Team</p>
    `;

        await sendEmail(
            email,
            'Thank you for your inquiry',
            userEmailHtml
        );

        res.status(201).json({
            message: 'Inquiry submitted successfully. We will contact you soon!',
            inquiry
        });
    } catch (error) {
        console.error('Create inquiry error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update inquiry status (Admin only)
exports.updateInquiry = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, isRead } = req.body;

        const inquiry = await Inquiry.findById(id);
        if (!inquiry) {
            return res.status(404).json({ message: 'Inquiry not found' });
        }

        if (status) inquiry.status = status;
        if (isRead !== undefined) inquiry.isRead = isRead;

        await inquiry.save();
        res.json(inquiry);
    } catch (error) {
        console.error('Update inquiry error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete inquiry (Admin only)
exports.deleteInquiry = async (req, res) => {
    try {
        const { id } = req.params;
        const inquiry = await Inquiry.findById(id);

        if (!inquiry) {
            return res.status(404).json({ message: 'Inquiry not found' });
        }

        await Inquiry.findByIdAndDelete(id);
        res.json({ message: 'Inquiry deleted successfully' });
    } catch (error) {
        console.error('Delete inquiry error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
