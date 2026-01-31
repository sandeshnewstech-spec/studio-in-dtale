import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    const [contactInfo, setContactInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [formStatus, setFormStatus] = useState({ type: '', message: '' });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchContactInfo();
    }, []);

    const fetchContactInfo = async () => {
        try {
            const response = await api.get('/contact');
            setContactInfo(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching contact info:', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus({ type: '', message: '' });
        setSubmitting(true);

        try {
            await api.post('/inquiries', formData);
            setFormStatus({
                type: 'success',
                message: 'Thank you! Your message has been sent successfully. We will contact you soon.',
            });
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
            });
        } catch (error) {
            setFormStatus({
                type: 'error',
                message: 'Failed to send message. Please try again.',
            });
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loader"></div>
            </div>
        );
    }

    return (
        <div className="contact-page">
            <div className="page-header">
                <div className="container">
                    <h1 className="fade-in">Contact Us</h1>
                    <p className="fade-in">Get in touch with us for your next project</p>
                </div>
            </div>

            <section className="contact-content-section section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Information */}


                        {/* Contact Form */}
                        <div className="contact-form-section">
                            <h3>Send Us a Message</h3>
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control"
                                            placeholder="Your Name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Email *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            placeholder="your@email.com"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Phone *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            className="form-control"
                                            placeholder="+1 234 567 8900"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Subject</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            className="form-control"
                                            placeholder="Subject"
                                            value={formData.subject}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Message *</label>
                                    <textarea
                                        name="message"
                                        className="form-control"
                                        placeholder="Tell us about your project..."
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        required
                                        rows="6"
                                    ></textarea>
                                </div>

                                {formStatus.message && (
                                    <div className={`form-status ${formStatus.type}`}>
                                        {formStatus.message}
                                    </div>
                                )}

                                <button type="submit" className="btn btn-primary" disabled={submitting}>
                                    {submitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Map */}
                    {/* {contactInfo?.mapUrl && (
                        <div className="map-section">
                            <h2 className="section-title">Find Us</h2>
                            <div className="map-container">
                                <iframe
                                    src={contactInfo.mapUrl}
                                    width="100%"
                                    height="450"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    title="Location Map"
                                ></iframe>
                            </div>
                        </div>
                    )} */}
                </div>
            </section>
        </div>
    );
};

export default Contact;
