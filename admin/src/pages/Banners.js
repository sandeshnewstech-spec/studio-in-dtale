import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Banners = () => {
    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
    });
    const [editId, setEditId] = useState(null); // Track which banner is being edited
    const [message, setMessage] = useState({ type: '', text: '' });

    // Pagination & Search
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    useEffect(() => {
        fetchBanners();
    }, []);

    const fetchBanners = async () => {
        try {
            const response = await api.get('/banners');
            setBanners(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching banners:', error);
            setLoading(false);
        }
    };

    // Filter Logic
    const filteredBanners = banners.filter(banner =>
        banner.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredBanners.slice(indexOfFirstItem, indexOfLastItem);

    // Reset pagination when search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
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

        if (!selectedFile && !editId) {
            setMessage({ type: 'error', text: 'Please select an image' });
            return;
        }

        const data = new FormData();
        if (selectedFile) {
            data.append('image', selectedFile);
        }
        data.append('title', formData.title);

        try {
            if (editId) {
                // Update existing banner
                await api.put(`/banners/${editId}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                setMessage({ type: 'success', text: 'Banner updated successfully!' });
            } else {
                // Create new banner
                await api.post('/banners', data, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                setMessage({ type: 'success', text: 'Banner uploaded successfully!' });
            }

            setShowModal(false);
            setFormData({ title: '' });
            setSelectedFile(null);
            setEditId(null);
            fetchBanners();
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to save banner' });
        }
    };

    const handleEdit = (banner) => {
        setFormData({ title: banner.title || '' });
        setEditId(banner._id);
        setSelectedFile(null); // Reset file input
        setShowModal(true);
    };

    const openAddModal = () => {
        setFormData({ title: '' });
        setEditId(null);
        setSelectedFile(null);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this banner?')) {
            return;
        }

        try {
            await api.delete(`/banners/${id}`);
            setMessage({ type: 'success', text: 'Banner deleted successfully!' });
            fetchBanners();
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to delete banner' });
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
                <h2>Banners Management</h2>
                <button className="btn btn-primary" onClick={openAddModal}>
                    + Add Banner
                </button>
            </div>

            {message.text && (
                <div className={`alert alert-${message.type}`}>
                    {message.text}
                </div>
            )}

            {/* Search and Filter */}
            <div className="card mb-3 p-3">
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Search banners by title..."
                        className="form-control"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="card">
                {currentItems.length > 0 ? (
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Title</th>
                                    <th>Order</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.map((banner) => (
                                    <tr key={banner._id}>
                                        <td>
                                            <img
                                                src={`${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://52.66.134.139:5002'}${banner.imageUrl}`}
                                                alt={banner.title}
                                                className="image-preview"
                                            />
                                        </td>
                                        <td>{banner.title || 'No title'}</td>
                                        <td>{banner.order}</td>
                                        <td>
                                            <span className={`badge badge-${banner.isActive ? 'success' : 'danger'}`}>
                                                {banner.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="table-actions">
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDelete(banner._id)}
                                                >
                                                    Delete
                                                </button>
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    style={{ marginLeft: '0.5rem' }}
                                                    onClick={() => handleEdit(banner)}
                                                >
                                                    Edit
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Pagination Controls */}
                        {filteredBanners.length > itemsPerPage && (
                            <div className="pagination">
                                <button
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                    className="btn btn-secondary btn-sm"
                                >
                                    Previous
                                </button>
                                <span className="page-info">
                                    Page {currentPage} of {Math.ceil(filteredBanners.length / itemsPerPage)}
                                </span>
                                <button
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filteredBanners.length / itemsPerPage)))}
                                    disabled={currentPage === Math.ceil(filteredBanners.length / itemsPerPage)}
                                    className="btn btn-secondary btn-sm"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <p style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                        {searchTerm ? 'No banners found matching your search.' : 'No banners yet. Click "Add Banner" to upload your first banner.'}
                    </p>
                )}
            </div>

            <style jsx>{`
                .pagination {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem;
                    border-top: 1px solid #eee;
                }
                .page-info {
                    font-size: 0.9rem;
                    color: #64748b;
                }
            `}</style>

            {/* Add Banner Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="modal-title">{editId ? 'Edit Banner' : 'Add New Banner'}</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>
                                ×
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label className="form-label">Banner Image {editId ? '(Leave empty to keep current)' : '*'}</label>
                                    <input
                                        type="file"
                                        className="form-control form-file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        required={!editId}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Title (Optional)</label>
                                    <input
                                        type="text"
                                        name="title"
                                        className="form-control"
                                        placeholder="Enter banner title"
                                        value={formData.title}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editId ? 'Update Banner' : 'Upload Banner'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Banners;
