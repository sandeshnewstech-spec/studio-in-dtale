import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';

const Team = () => {
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMember, setEditingMember] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        designation: '',
        description: '',
        image: null
    });
    const [imagePreview, setImagePreview] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchTeam();
    }, []);

    const fetchTeam = async () => {
        try {
            const response = await api.get('/team');
            setTeam(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch team members');
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, image: file }));
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const getImageUrl = (url) => {
        if (!url) return '';
        if (url.startsWith('http')) return url;
        return `http://52.66.134.139:5002${url}`;
    };

    const openModal = (member = null) => {
        if (member) {
            setEditingMember(member);
            setFormData({
                name: member.name,
                designation: member.designation,
                description: member.description || '',
                image: null
            });
            setImagePreview(getImageUrl(member.imageUrl));
        } else {
            setEditingMember(null);
            setFormData({
                name: '',
                designation: '',
                description: '',
                image: null
            });
            setImagePreview(null);
        }
        setIsModalOpen(true);
        setError(null);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingMember(null);
        setImagePreview(null);
        setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.designation) {
            setError('Name and Designation are required');
            return;
        }

        setIsProcessing(true);
        setError(null);

        const data = new FormData();
        data.append('name', formData.name);
        data.append('designation', formData.designation);
        data.append('description', formData.description);
        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            if (editingMember) {
                await api.put(`/team/${editingMember._id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/team', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            fetchTeam();
            closeModal();
        } catch (err) {
            setError(err.response?.data?.message || 'Error saving team member');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this member?')) {
            try {
                await api.delete(`/team/${id}`);
                fetchTeam();
            } catch (err) {
                alert(err.response?.data?.message || 'Error deleting member');
            }
        }
    };

    return (
        <div className="fade-in">
            <div className="flex justify-between items-center mb-3">
                <div>
                    <h2 className="header-title">Our Team</h2>
                    <p className="text-secondary">Manage your team members</p>
                </div>
                <button className="btn btn-primary" onClick={() => openModal()}>
                    <span className="flex items-center gap-1"><FaPlus /> Add Member</span>
                </button>
            </div>

            {error && !isModalOpen && <div className="alert alert-danger">{error}</div>}

            {loading && !team.length ? (
                <div className="loading">
                    <div className="spinner"></div>
                </div>
            ) : (
                <div className="grid-container">
                    {team.map((member) => (
                        <div key={member._id} className="team-card">
                            <div className="team-image-wrapper">
                                <img
                                    src={getImageUrl(member.imageUrl)}
                                    alt={member.name}
                                    className="team-image"
                                />
                                <div className="team-overlay">
                                    <div className="team-actions">
                                        <button
                                            className="action-btn edit"
                                            onClick={() => openModal(member)}
                                            title="Edit"
                                        >
                                            <FaEdit />
                                        </button>
                                        <button
                                            className="action-btn delete"
                                            onClick={() => handleDelete(member._id)}
                                            title="Delete"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="team-content text-center">
                                <h3 className="team-name">{member.name}</h3>
                                <p className="team-designation">{member.designation}</p>
                                <p className="team-description">{member.description}</p>
                            </div>
                        </div>
                    ))}

                    {team.length === 0 && (
                        <div className="empty-state">
                            <i className="empty-icon">👥</i>
                            <h3>No team members yet</h3>
                            <button className="btn btn-primary mt-2" onClick={() => openModal()}>
                                Add Team Member
                            </button>
                        </div>
                    )}
                </div>
            )}

            {isModalOpen && (
                <div className="modal-overlay" onClick={(e) => {
                    if (e.target.className === 'modal-overlay') closeModal();
                }}>
                    <div className="modal slide-up">
                        <div className="modal-header">
                            <h3 className="modal-title">
                                {editingMember ? 'Edit Member' : 'New Member'}
                            </h3>
                            <button className="modal-close" onClick={closeModal}><FaTimes /></button>
                        </div>
                        <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
                            {isProcessing && (
                                <div className="processing-overlay">
                                    <div className="spinner"></div>
                                </div>
                            )}
                            <div className="modal-body">
                                {error && <div className="alert alert-danger mb-2">{error}</div>}

                                <div className="form-group">
                                    <label className="form-label">Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="e.g. John Doe"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Designation *</label>
                                    <input
                                        type="text"
                                        name="designation"
                                        className="form-control"
                                        value={formData.designation}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="e.g. Senior Architect"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Description</label>
                                    <textarea
                                        name="description"
                                        className="form-control"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        rows="3"
                                        placeholder="Brief bio..."
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Profile Image</label>
                                    <div className={`image-upload-area ${imagePreview ? 'has-image' : ''}`}>
                                        <input
                                            type="file"
                                            name="image"
                                            onChange={handleImageChange}
                                            accept="image/*"
                                            id="team-image-upload"
                                            className="hidden-input"
                                            required={!editingMember}
                                        />
                                        <label htmlFor="team-image-upload" className="upload-label">
                                            {imagePreview ? (
                                                <img src={imagePreview} alt="Preview" className="preview-img" style={{ height: '200px', width: 'auto' }} />
                                            ) : (
                                                <div className="upload-placeholder">
                                                    <span>Click to upload photo</span>
                                                </div>
                                            )}
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" disabled={isProcessing}>
                                    {isProcessing ? 'Saving...' : (editingMember ? 'Update Member' : 'Add Member')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style jsx>{`
                .grid-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                    gap: 24px;
                }

                .team-card {
                    background: white;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
                    transition: all 0.3s ease;
                    position: relative;
                }

                .team-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                }

                .team-image-wrapper {
                    position: relative;
                    height: 280px;
                    overflow: hidden;
                }

                .team-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .team-overlay {
                    position: absolute;
                    inset: 0;
                    background: rgba(0, 0, 0, 0.5);
                    opacity: 0;
                    transition: opacity 0.3s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .team-card:hover .team-overlay { opacity: 1; }

                .team-actions {
                    display: flex;
                    gap: 12px;
                }

                .action-btn {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: white;
                    border: none;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: transform 0.2s;
                }

                .action-btn:hover { transform: scale(1.1); }
                .action-btn.delete:hover { color: var(--danger); }

                .team-content { padding: 1.5rem; }

                .team-name {
                    font-size: 1.1rem;
                    font-weight: 600;
                    color: var(--text-primary);
                    margin-bottom: 0.25rem;
                }

                .team-designation {
                    color: var(--secondary);
                    font-size: 0.875rem;
                    font-weight: 500;
                    margin-bottom: 0.75rem;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .team-description {
                    color: var(--text-secondary);
                    font-size: 0.875rem;
                    line-height: 1.5;
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .processing-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(255, 255, 255, 0.8);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 10;
                    border-radius: 8px;
                }

                .image-upload-area {
                    border: 2px dashed var(--border);
                    border-radius: 8px;
                    min-height: 200px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--bg-primary);
                    transition: all 0.3s ease;
                    overflow: hidden;
                }
                
                .upload-placeholder {
                    text-align: center;
                    color: var(--text-secondary);
                }

                .hidden-input { display: none; }
                .upload-label { width: 100%; height: 100%; cursor: pointer; display: flex; align-items: center; justify-content: center; }

                .empty-state {
                    grid-column: 1 / -1;
                    padding: 4rem;
                    text-align: center;
                    background: white;
                    border-radius: 12px;
                    border: 2px dashed var(--border);
                }
                .empty-icon { font-size: 3rem; display: block; margin-bottom: 1rem; font-style: normal; }
            `}</style>
        </div>
    );
};

export default Team;
