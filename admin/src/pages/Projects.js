import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FaEdit, FaTrash, FaTimes } from 'react-icons/fa';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        shortDescription: '',
        description: '',
        category: '',
        location: '',
        area: '',
        year: '',
        client: '',
        isFeatured: false,
        isActive: true,
        thumbnail: null,
        gallery: []
    });
    const [thumbnailPreview, setThumbnailPreview] = useState(null);
    const [galleryPreviews, setGalleryPreviews] = useState([]);
    const [error, setError] = useState(null);

    // Pagination & Search
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    useEffect(() => {
        fetchProjects();
        fetchCategories();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await api.get('/projects');
            setProjects(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch projects');
            setLoading(false);
        }
    };

    // Filter Logic
    const filteredProjects = projects.filter(project =>
        project.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredProjects.slice(indexOfFirstItem, indexOfLastItem);

    // Reset pagination when search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data);
        } catch (err) {
            console.error('Failed to fetch categories');
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleThumbnailChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, thumbnail: file }));
            setThumbnailPreview(URL.createObjectURL(file));
        }
    };

    const handleGalleryChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setFormData(prev => ({ ...prev, gallery: files }));
            const previews = files.map(file => URL.createObjectURL(file));
            setGalleryPreviews(previews);
        }
    };

    const getImageUrl = (url) => {
        if (!url) return '';
        if (url.startsWith('http')) return url;
        return `http://52.66.134.139:5002${url}`;
    };

    const openModal = (project = null) => {
        if (project) {
            setEditingProject(project);
            setFormData({
                title: project.title,
                shortDescription: project.shortDescription,
                description: project.description,
                category: project.category._id || project.category,
                location: project.location || '',
                area: project.area || '',
                year: project.year || '',
                client: project.client || '',
                isFeatured: project.isFeatured,
                isActive: project.isActive,
                thumbnail: null,
                gallery: []
            });
            setThumbnailPreview(getImageUrl(project.thumbnailUrl));
            setGalleryPreviews(project.images.map(img => getImageUrl(img)));
        } else {
            setEditingProject(null);
            setFormData({
                title: '',
                shortDescription: '',
                description: '',
                category: categories[0]?._id || '',
                location: '',
                area: '',
                year: new Date().getFullYear().toString(),
                client: '',
                isFeatured: false,
                isActive: true,
                thumbnail: null,
                gallery: []
            });
            setThumbnailPreview(null);
            setGalleryPreviews([]);
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingProject(null);
        setThumbnailPreview(null);
        setGalleryPreviews([]);
        setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.title.trim()) return setError('Title is required');
        if (!formData.category) return setError('Category is required');

        setIsProcessing(true);
        setError(null);

        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (key === 'thumbnail') {
                if (formData.thumbnail) data.append('thumbnail', formData.thumbnail);
            } else if (key === 'gallery') {
                formData.gallery.forEach(file => data.append('gallery', file));
            } else {
                data.append(key, formData[key]);
            }
        });

        try {
            if (editingProject) {
                await api.put(`/projects/${editingProject._id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/projects', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            fetchProjects();
            closeModal();
        } catch (err) {
            setError(err.response?.data?.message || 'Error saving project');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await api.delete(`/projects/${id}`);
                fetchProjects();
            } catch (err) {
                alert(err.response?.data?.message || 'Error deleting project');
            }
        }
    };

    return (
        <div className="fade-in">
            <div className="flex justify-between items-center mb-3">
                <div>
                    <h2 className="header-title">Projects</h2>
                    <p className="text-secondary">Showcase your portfolio</p>
                </div>
                <button className="btn btn-primary" onClick={() => openModal()}>
                    <span>+</span> Add Project
                </button>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {/* Search */}
            <div className="card mb-3 p-3">
                <input
                    type="text"
                    placeholder="Search projects..."
                    className="form-control"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {loading && !projects.length ? (
                <div className="loading">
                    <div className="spinner"></div>
                </div>
            ) : (
                <>
                    <div className="grid-container">
                        {currentItems.map((project) => (
                            <div key={project._id} className="project-card">
                                <div className="project-image-wrapper">
                                    <img
                                        src={getImageUrl(project.thumbnailUrl)}
                                        alt={project.title}
                                        className="project-image"
                                    />
                                    <div className="project-overlay">
                                        <div className="project-actions">
                                            <button
                                                className="action-btn edit"
                                                onClick={() => openModal(project)}
                                                title="Edit"
                                            >
                                                <FaEdit />
                                            </button>
                                            <button
                                                className="action-btn delete"
                                                onClick={() => handleDelete(project._id)}
                                                title="Delete"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>
                                    {project.isFeatured && (
                                        <span className="featured-badge">Featured</span>
                                    )}
                                </div>
                                <div className="project-content">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="category-label">
                                            {project.category?.title || 'Uncategorized'}
                                        </span>
                                        <span className={`status-dot ${project.isActive ? 'active' : 'inactive'}`}></span>
                                    </div>
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-description">{project.shortDescription}</p>
                                    <div className="project-footer">
                                        <span>📍 {project.location || 'N/A'}</span>
                                        <span>📐 {project.area || 'N/A'}</span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {currentItems.length === 0 && (
                            <div className="empty-state">
                                <i className="empty-icon">🏗️</i>
                                <h3>{searchTerm ? 'No projects found' : 'No projects yet'}</h3>
                                <p>{searchTerm ? 'Try filtering with a different term' : 'Start building your portfolio by adding a project.'}</p>
                                {!searchTerm && (
                                    <button className="btn btn-primary mt-2" onClick={() => openModal()}>
                                        Create Project
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Pagination Controls */}
                    {filteredProjects.length > itemsPerPage && (
                        <div className="pagination">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="btn btn-secondary btn-sm"
                            >
                                Previous
                            </button>
                            <span className="page-info">
                                Page {currentPage} of {Math.ceil(filteredProjects.length / itemsPerPage)}
                            </span>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filteredProjects.length / itemsPerPage)))}
                                disabled={currentPage === Math.ceil(filteredProjects.length / itemsPerPage)}
                                className="btn btn-secondary btn-sm"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}

            {isModalOpen && (
                <div className="modal-overlay" onClick={(e) => {
                    if (e.target.className === 'modal-overlay') closeModal();
                }}>
                    <div className="modal slide-up modal-lg">
                        <div className="modal-header">
                            <h3 className="modal-title">
                                {editingProject ? 'Edit Project' : 'New Project'}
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
                                <div className="row">
                                    <div className="col-8">
                                        <div className="form-group">
                                            <label className="form-label">Title</label>
                                            <input
                                                type="text"
                                                name="title"
                                                className="form-control"
                                                value={formData.title}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Short Description</label>
                                            <input
                                                type="text"
                                                name="shortDescription"
                                                className="form-control"
                                                value={formData.shortDescription}
                                                onChange={handleInputChange}
                                                required
                                                maxLength="100"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Full Description</label>
                                            <textarea
                                                name="description"
                                                className="form-control"
                                                value={formData.description}
                                                onChange={handleInputChange}
                                                rows="5"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-4">
                                        <div className="form-group">
                                            <label className="form-label">Category</label>
                                            <select
                                                name="category"
                                                className="form-control"
                                                value={formData.category}
                                                onChange={handleInputChange}
                                                required
                                            >
                                                <option value="">Select Category</option>
                                                {categories.map(cat => (
                                                    <option key={cat._id} value={cat._id}>{cat.title}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Location</label>
                                            <input
                                                type="text"
                                                name="location"
                                                className="form-control"
                                                value={formData.location}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Area (sq ft)</label>
                                            <input
                                                type="text"
                                                name="area"
                                                className="form-control"
                                                value={formData.area}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Year</label>
                                            <input
                                                type="text"
                                                name="year"
                                                className="form-control"
                                                value={formData.year}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Client</label>
                                            <input
                                                type="text"
                                                name="client"
                                                className="form-control"
                                                value={formData.client}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <h4 className="section-title">Images</h4>
                                <div className="row">
                                    <div className="col-4">
                                        <div className="form-group">
                                            <label className="form-label">Thumbnail</label>
                                            <div className="image-upload-wrapper">
                                                <input
                                                    type="file"
                                                    onChange={handleThumbnailChange}
                                                    accept="image/*"
                                                    id="thumbnail-upload"
                                                    className="hidden-input"
                                                    required={!editingProject}
                                                />
                                                <label htmlFor="thumbnail-upload" className="upload-box">
                                                    {thumbnailPreview ? (
                                                        <img src={thumbnailPreview} alt="Preview" className="preview-img" />
                                                    ) : (
                                                        <div className="upload-placeholder">
                                                            <span>Upload Thumbnail</span>
                                                        </div>
                                                    )}
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-8">
                                        <div className="form-group">
                                            <label className="form-label">Gallery Images</label>
                                            <input
                                                type="file"
                                                onChange={handleGalleryChange}
                                                accept="image/*"
                                                multiple
                                                className="form-control mb-2"
                                                id="gallery-upload"
                                            />
                                            <div className="gallery-preview">
                                                {galleryPreviews.map((preview, index) => (
                                                    <img key={index} src={preview} alt={`Gallery ${index}`} className="gallery-thumb" />
                                                ))}
                                            </div>
                                        </div >
                                    </div >
                                </div >

                                <div className="flex gap-2 mt-2">
                                    <div className="checkbox-wrapper">
                                        <input
                                            type="checkbox"
                                            name="isFeatured"
                                            checked={formData.isFeatured}
                                            onChange={handleInputChange}
                                            id="isFeatured"
                                        />
                                        <label htmlFor="isFeatured">Featured Project</label>
                                    </div>
                                    <div className="checkbox-wrapper">
                                        <input
                                            type="checkbox"
                                            name="isActive"
                                            checked={formData.isActive}
                                            onChange={handleInputChange}
                                            id="isActive"
                                        />
                                        <label htmlFor="isActive">Active</label>
                                    </div>
                                </div>
                            </div >
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" disabled={loading}>
                                    {loading ? 'Saving...' : (editingProject ? 'Update Project' : 'Create Project')}
                                </button>
                            </div>
                        </form >
                    </div >
                </div >
            )}

            <style jsx>{`
                .grid-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
                    gap: 24px;
                }

                .project-card {
                    background: white;
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
                    transition: all 0.3s ease;
                    position: relative;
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

                .project-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
                }

                .project-image-wrapper {
                    position: relative;
                    height: 220px;
                    overflow: hidden;
                }

                .project-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .project-overlay {
                    position: absolute;
                    inset: 0;
                    background: rgba(0, 0, 0, 0.4);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .project-card:hover .project-overlay {
                    opacity: 1;
                }

                .project-actions {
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

                .action-btn:hover {
                    transform: scale(1.1);
                }

                .action-btn.delete:hover {
                    color: var(--danger);
                }

                .featured-badge {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    background: var(--warning);
                    color: white;
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.75rem;
                    font-weight: 600;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }

                .project-content {
                    padding: 1.5rem;
                }

                .category-label {
                    font-size: 0.75rem;
                    color: var(--primary);
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .status-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                }

                .status-dot.active { background: var(--success); }
                .status-dot.inactive { background: var(--text-light); }

                .project-title {
                    font-size: 1.25rem;
                    font-weight: 700;
                    margin: 8px 0;
                    color: var(--text-primary);
                }

                .project-description {
                    color: var(--text-secondary);
                    font-size: 0.875rem;
                    line-height: 1.5;
                    margin-bottom: 16px;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .project-footer {
                    display: flex;
                    justify-content: space-between;
                    color: var(--text-light);
                    font-size: 0.8rem;
                    border-top: 1px solid var(--border);
                    padding-top: 12px;
                }

                .modal-lg {
                    max-width: 900px;
                }

                .row {
                    display: flex;
                    gap: 24px;
                    margin-bottom: 24px;
                }

                .col-8 { flex: 2; }
                .col-4 { flex: 1; }

                .section-title {
                    font-size: 1rem;
                    color: var(--text-primary);
                    margin: 24px 0 16px;
                    padding-bottom: 8px;
                    border-bottom: 1px solid var(--border);
                }

                .upload-box {
                    border: 2px dashed var(--border);
                    border-radius: 8px;
                    height: 150px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    overflow: hidden;
                }

                .gallery-preview {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
                    gap: 8px;
                    margin-top: 12px;
                }

                .gallery-thumb {
                    width: 100%;
                    height: 80px;
                    object-fit: cover;
                    border-radius: 4px;
                }

                .preview-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .checkbox-wrapper {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .pagination {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem;
                    border-top: 1px solid #eee;
                    margin-top: 1rem;
                }
                .page-info {
                    font-size: 0.9rem;
                    color: #64748b;
                }
            `}</style>
        </div >
    );
};

export default Projects;
