import React, { useState, useEffect } from 'react';
import api from '../services/api';

const About = () => {
    const [about, setAbout] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        mission: '',
        vision: '',
        homeTitle: '',
        homeDescription: '',
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchAbout();
    }, []);

    const fetchAbout = async () => {
        try {
            const response = await api.get('/about');
            setAbout(response.data);
            setFormData({
                title: response.data.title || '',
                description: response.data.description || '',
                mission: response.data.mission || '',
                vision: response.data.vision || '',
                homeTitle: response.data.homeTitle || '',
                homeDescription: response.data.homeDescription || '',
            });
            setLoading(false);
        } catch (error) {
            console.error('Error fetching about:', error);
            setLoading(false);
        }
    };

    const getImageUrl = (url) => {
        if (!url) return '';
        if (url.startsWith('http')) return url;
        return `${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://52.66.134.139:5002'}${url}`;
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        const data = new FormData();
        if (selectedFile) {
            data.append('image', selectedFile);
        }
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('mission', formData.mission);
        data.append('vision', formData.vision);
        data.append('homeTitle', formData.homeTitle);
        data.append('homeDescription', formData.homeDescription);

        try {
            await api.put('/about', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            setMessage({ type: 'success', text: 'About section updated successfully!' });
            setEditing(false);
            setSelectedFile(null);
            fetchAbout();
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to update' });
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-3">
                <h2>About Us Management</h2>
                <button
                    className="btn btn-primary"
                    onClick={() => setEditing(!editing)}
                >
                    {editing ? 'Cancel' : 'Edit'}
                </button>
            </div>

            {message.text && (
                <div className={`alert alert-${message.type}`}>
                    {message.text}
                </div>
            )}

            <div className="card">
                {editing ? (
                    <form onSubmit={handleSubmit}>
                        <div className="form-section-title mb-3 border-bottom pb-2">
                            <h4>Home Page Intro Section</h4>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Home Intro Title</label>
                            <input
                                type="text"
                                name="homeTitle"
                                className="form-control"
                                value={formData.homeTitle}
                                onChange={handleChange}
                                placeholder="Short intro title for Home page"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Home Intro Description</label>
                            <textarea
                                name="homeDescription"
                                className="form-control"
                                value={formData.homeDescription}
                                onChange={handleChange}
                                rows="3"
                                placeholder="Short intro description for Home page"
                            ></textarea>
                        </div>

                        <div className="form-section-title mb-3 mt-4 border-bottom pb-2">
                            <h4>Primary About Content</h4>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Title *</label>
                            <input
                                type="text"
                                name="title"
                                className="form-control"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Description *</label>
                            <textarea
                                name="description"
                                className="form-control"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                rows="4"
                            ></textarea>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Mission</label>
                            <textarea
                                name="mission"
                                className="form-control"
                                value={formData.mission}
                                onChange={handleChange}
                                rows="3"
                            ></textarea>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Vision</label>
                            <textarea
                                name="vision"
                                className="form-control"
                                value={formData.vision}
                                onChange={handleChange}
                                rows="3"
                            ></textarea>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Image</label>
                            <input
                                type="file"
                                className="form-control form-file"
                                accept="image/*"
                                onChange={handleFileChange}
                            />
                            {selectedFile ? (
                                <div className="mt-2">
                                    <p className="text-secondary text-sm mb-1">New Image Preview:</p>
                                    <img
                                        src={URL.createObjectURL(selectedFile)}
                                        alt="Preview"
                                        className="image-preview-lg"
                                    />
                                </div>
                            ) : about?.imageUrl && (
                                <div className="mt-2">
                                    <p className="text-secondary text-sm mb-1">Current Image:</p>
                                    <img
                                        src={getImageUrl(about.imageUrl)}
                                        alt="Current"
                                        className="image-preview-lg"
                                    />
                                </div>
                            )}
                        </div>

                        <button type="submit" className="btn btn-primary">
                            Save Changes
                        </button>
                    </form>
                ) : (
                    <div>
                        <h3>{about?.title}</h3>
                        <p>{about?.description}</p>
                        {about?.mission && (
                            <div className="mt-3">
                                <h4>Mission</h4>
                                <p>{about.mission}</p>
                            </div>
                        )}
                        {about?.vision && (
                            <div className="mt-3">
                                <h4>Vision</h4>
                                <p>{about.vision}</p>
                            </div>
                        )}
                        <hr className="my-4" />
                        <h4 className="mb-3">Home Page Intro</h4>
                        {(about?.homeTitle || about?.homeDescription) && (
                            <div>
                                <h5>{about?.homeTitle}</h5>
                                <p>{about?.homeDescription}</p>
                            </div>
                        )}
                        {about?.imageUrl && (
                            <div className="mt-3">
                                <img
                                    src={`${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://52.66.134.139:5002'}${about.imageUrl}`}
                                    alt={about.title}
                                    className="image-preview-lg"
                                />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default About;
