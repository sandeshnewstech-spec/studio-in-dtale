import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        image: null,
        isActive: true,
        order: 0
    });
    const [imagePreview, setImagePreview] = useState(null);
    const [error, setError] = useState(null);

    // Pagination & Search
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch categories');
            setLoading(false);
        }
    };

    // Filter Logic
    const filteredCategories = categories.filter(category =>
        category.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredCategories.slice(indexOfFirstItem, indexOfLastItem);

    // Reset pagination when search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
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

    const openModal = (category = null) => {
        if (category) {
            setEditingCategory(category);
            setFormData({
                title: category.title,
                description: category.description,
                image: null,
                isActive: category.isActive,
                order: category.order
            });
            setImagePreview(getImageUrl(category.imageUrl));
        } else {
            setEditingCategory(null);
            setFormData({
                title: '',
                description: '',
                image: null,
                isActive: true,
                order: 0
            });
            setImagePreview(null);
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingCategory(null);
        setImagePreview(null);
        setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title.trim()) {
            setError('Title is required');
            return;
        }

        setIsProcessing(true);
        setError(null);

        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('order', formData.order);
        data.append('isActive', formData.isActive);
        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            if (editingCategory) {
                await api.put(`/categories/${editingCategory._id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/categories', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            fetchCategories();
            closeModal();
        } catch (err) {
            setError(err.response?.data?.message || 'Error saving category');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            try {
                await api.delete(`/categories/${id}`);
                fetchCategories();
            } catch (err) {
                alert(err.response?.data?.message || 'Error deleting category');
            }
        }
    };

    return (
        <div className="fade-in">
            <div className="flex justify-between items-center mb-3">
                <div>
                    <h2 className="header-title">Categories</h2>
                    <p className="text-secondary">Manage your STUDIO IN D-TALE categories</p>
                </div>
                <button className="btn btn-primary" onClick={() => openModal()}>
                    <span>+</span> Add Category
                </button>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {/* Search */}
            <div className="card mb-3 p-3">
                <input
                    type="text"
                    placeholder="Search categories..."
                    className="form-control"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {loading && !categories.length ? (
                <div className="loading">
                    <div className="spinner"></div>
                </div>
            ) : (
                <>
                    <div className="grid-container">
                        {currentItems.map((category) => (
                            <div key={category._id} className="category-card">
                                <div className="category-image-wrapper">
                                    <img
                                        src={getImageUrl(category.imageUrl)}
                                        alt={category.title}
                                        className="category-image"
                                    />
                                    <div className="category-overlay">
                                        <div className="category-actions">
                                            <button
                                                className="action-btn edit"
                                                onClick={() => openModal(category)}
                                                title="Edit"
                                            >
                                                <FaEdit />
                                            </button>
                                            <button
                                                className="action-btn delete"
                                                onClick={() => handleDelete(category._id)}
                                                title="Delete"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>
                                    {!category.isActive && (
                                        <span className="status-badge inactive">Inactive</span>
                                    )}
                                </div>
                                <div className="category-content">
                                    <h3 className="category-title">{category.title}</h3>
                                    <p className="category-description">{category.description}</p>
                                    <div className="category-meta">
                                        <span className="badge badge-info">Order: {category.order}</span>
                                        <span className="badge badge-success">{category.isActive ? 'Active' : 'Hidden'}</span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {currentItems.length === 0 && (
                            <div className="empty-state">
                                <i className="empty-icon">📁</i>
                                <h3>{searchTerm ? 'No categories found' : 'No categories yet'}</h3>
                                <p>{searchTerm ? 'Try filtering with a different term' : 'Get started by creating your first category.'}</p>
                                {!searchTerm && (
                                    <button className="btn btn-primary mt-2" onClick={() => openModal()}>
                                        Create Category
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Pagination Controls */}
                    {filteredCategories.length > itemsPerPage && (
                        <div className="pagination">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="btn btn-secondary btn-sm"
                            >
                                Previous
                            </button>
                            <span className="page-info">
                                Page {currentPage} of {Math.ceil(filteredCategories.length / itemsPerPage)}
                            </span>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filteredCategories.length / itemsPerPage)))}
                                disabled={currentPage === Math.ceil(filteredCategories.length / itemsPerPage)}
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
                    <div className="modal slide-up">
                        <div className="modal-header">
                            <h3 className="modal-title">
                                {editingCategory ? 'Edit Category' : 'New Category'}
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
                                <div className="form-group">
                                    <label className="form-label">Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        className="form-control"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="e.g. Modern Living Room"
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
                                        placeholder="Brief description of the category..."
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Category Image</label>
                                    <div className={`image-upload-area ${imagePreview ? 'has-image' : ''}`}>
                                        <input
                                            type="file"
                                            name="image"
                                            onChange={handleImageChange}
                                            accept="image/*"
                                            id="image-upload"
                                            className="hidden-input"
                                            required={!editingCategory}
                                        />
                                        <label htmlFor="image-upload" className="upload-label">
                                            {imagePreview ? (
                                                <img src={imagePreview} alt="Preview" className="preview-img" />
                                            ) : (
                                                <div className="upload-placeholder">
                                                    <span>Click to upload image</span>
                                                    <small>Recommended: 800x600px</small>
                                                </div>
                                            )}
                                        </label>
                                    </div>
                                </div >

                                <div className="flex gap-2">
                                    <div className="form-group flex-1">
                                        <label className="form-label">Display Order</label>
                                        <input
                                            type="number"
                                            name="order"
                                            className="form-control"
                                            value={formData.order}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="form-group flex-1">
                                        <label className="form-label">Status</label>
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
                                </div>
                            </div >
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" disabled={loading}>
                                    {loading ? 'Saving...' : (editingCategory ? 'Update Category' : 'Create Category')}
                                </button>
                            </div>
                        </form >
                    </div >
                </div >
            )}

            <style jsx>{`
                .grid-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 24px;
                    padding: 0 0 2rem 0;
                }

                .category-card {
                    background: white;
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
                    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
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

                .category-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
                }

                .category-image-wrapper {
                    position: relative;
                    height: 200px;
                    overflow: hidden;
                }

                .category-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.5s ease;
                }

                .category-card:hover .category-image {
                    transform: scale(1.05);
                }

                .category-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.4);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .category-card:hover .category-overlay {
                    opacity: 1;
                }

                .category-actions {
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
                    font-size: 1.2rem;
                    transition: transform 0.2s ease, background 0.2s;
                }

                .action-btn:hover {
                    transform: scale(1.1);
                    background: var(--bg-primary);
                }

                .action-btn.delete:hover {
                    color: var(--danger);
                }

                .category-content {
                    padding: 1.5rem;
                }

                .category-title {
                    font-size: 1.1rem;
                    font-weight: 600;
                    margin-bottom: 0.5rem;
                    color: var(--text-primary);
                }

                .category-description {
                    color: var(--text-secondary);
                    font-size: 0.875rem;
                    line-height: 1.5;
                    margin-bottom: 1rem;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .category-meta {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .status-badge {
                    position: absolute;
                    top: 12px;
                    left: 12px;
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.75rem;
                    font-weight: 600;
                    z-index: 10;
                }

                .status-badge.inactive {
                    background: rgba(0, 0, 0, 0.6);
                    color: white;
                    backdrop-filter: blur(4px);
                }

                /* Image Upload Area */
                .image-upload-area {
                    border: 2px dashed var(--border);
                    border-radius: 12px;
                    min-height: 200px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--bg-primary);
                    transition: all 0.3s ease;
                    overflow: hidden;
                }

                .image-upload-area:hover {
                    border-color: var(--primary);
                    background: rgba(102, 126, 234, 0.05);
                }

                .hidden-input {
                    display: none;
                }

                .upload-label {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    padding: 1rem;
                }

                .upload-placeholder {
                    text-align: center;
                    color: var(--text-secondary);
                }

                .upload-placeholder span {
                    display: block;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                }

                .preview-img {
                    max-width: 100%;
                    max-height: 300px; /* Limit height */
                    border-radius: 8px;
                    object-fit: cover;
                }

                .checkbox-wrapper {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    margin-top: 0.5rem;
                }

                .empty-state {
                    grid-column: 1 / -1;
                    padding: 4rem;
                    text-align: center;
                    color: var(--text-secondary);
                    background: white;
                    border-radius: 16px;
                    border: 2px dashed var(--border);
                }

                .empty-icon {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                    display: block;
                    font-style: normal;
                }

                .slide-up {
                    animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                }

                @keyframes slideUp {
                    from { transform: translateY(50px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }

                .fade-in {
                    animation: fadeIn 0.4s ease-out;
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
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

export default Categories;
