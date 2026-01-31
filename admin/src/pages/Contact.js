import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Contact = () => {
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [formData, setFormData] = useState({
        email: '',
        phone: '',
        address: '',
        workingHours: '',
        mapUrl: '',
        socialMedia: {
            facebook: '',
            instagram: '',
            twitter: '',
            linkedin: '',
        },
    });

    useEffect(() => {
        fetchContact();
    }, []);

    const fetchContact = async () => {
        try {
            const response = await api.get('/contact');
            if (response.data) {
                setFormData({
                    ...response.data,
                    socialMedia: response.data.socialMedia || {
                        facebook: '',
                        instagram: '',
                        twitter: '',
                        linkedin: '',
                    },
                });
            }
            setLoading(false);
        } catch (error) {
            console.error('Error fetching contact info:', error);
            // Don't show error if it's just 404 (not created yet)
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith('social_')) {
            const socialPlatform = name.split('_')[1];
            setFormData({
                ...formData,
                socialMedia: {
                    ...formData.socialMedia,
                    [socialPlatform]: value,
                },
            });
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        try {
            await api.put('/contact', formData);
            setMessage({ type: 'success', text: 'Contact information updated successfully!' });
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to update contact information' });
            console.error('Error updating contact:', error);
        }
    };

    if (loading) {
        return <div className="loading"><div className="spinner"></div></div>;
    }

    return (
        <div>
            <h2>Contact Information Management</h2>

            {message.text && (
                <div className={`alert alert-${message.type}`}>
                    {message.text}
                </div>
            )}

            <div className="card">
                <form onSubmit={handleSubmit}>
                    <h3 className="mb-3">General Information</h3>
                    <div className="grid-2">
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="contact@example.com"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Phone Number</label>
                            <input
                                type="text"
                                name="phone"
                                className="form-control"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+1 234 567 8900"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Physical Address</label>
                        <textarea
                            name="address"
                            className="form-control"
                            value={formData.address}
                            onChange={handleChange}
                            rows="3"
                            placeholder="123 Interior Ave, Design City..."
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Working Hours</label>
                        <input
                            type="text"
                            name="workingHours"
                            className="form-control"
                            value={formData.workingHours}
                            onChange={handleChange}
                            placeholder="Mon - Fri: 9:00 AM - 6:00 PM"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Google Maps Embed URL</label>
                        <input
                            type="text"
                            name="mapUrl"
                            className="form-control"
                            value={formData.mapUrl}
                            onChange={handleChange}
                            placeholder="https://www.google.com/maps/embed?..."
                        />
                        <small className="text-muted">
                            Go to Google Maps &rarr; Share &rarr; Embed a map &rarr; Copy HTML &rarr; Extract the src URL only.
                        </small>
                    </div>

                    <h3 className="mb-3 mt-4">Social Media Links</h3>
                    <div className="grid-2">
                        <div className="form-group">
                            <label className="form-label">Facebook</label>
                            <input
                                type="text"
                                name="social_facebook"
                                className="form-control"
                                value={formData.socialMedia.facebook}
                                onChange={handleChange}
                                placeholder="https://facebook.com/..."
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Instagram</label>
                            <input
                                type="text"
                                name="social_instagram"
                                className="form-control"
                                value={formData.socialMedia.instagram}
                                onChange={handleChange}
                                placeholder="https://instagram.com/..."
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Twitter / X</label>
                            <input
                                type="text"
                                name="social_twitter"
                                className="form-control"
                                value={formData.socialMedia.twitter}
                                onChange={handleChange}
                                placeholder="https://twitter.com/..."
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">LinkedIn</label>
                            <input
                                type="text"
                                name="social_linkedin"
                                className="form-control"
                                value={formData.socialMedia.linkedin}
                                onChange={handleChange}
                                placeholder="https://linkedin.com/..."
                            />
                        </div>
                    </div>

                    <div className="mt-4">
                        <button type="submit" className="btn btn-primary">
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Contact;
