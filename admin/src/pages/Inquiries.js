import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Inquiries = () => {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchInquiries();
    }, []);

    const fetchInquiries = async () => {
        try {
            const response = await api.get('/inquiries');
            setInquiries(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching inquiries:', error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this inquiry?')) {
            return;
        }

        try {
            await api.delete(`/inquiries/${id}`);
            setMessage({ type: 'success', text: 'Inquiry deleted successfully' });
            fetchInquiries();
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to delete inquiry' });
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return <div className="loading"><div className="spinner"></div></div>;
    }

    return (
        <div>
            <h2>Inquiries Management</h2>

            {message.text && (
                <div className={`alert alert-${message.type}`}>
                    {message.text}
                </div>
            )}

            <div className="card">
                {inquiries.length > 0 ? (
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Subject</th>
                                    <th>Message</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {inquiries.map((inquiry) => (
                                    <tr key={inquiry._id}>
                                        <td>{formatDate(inquiry.createdAt || inquiry.date)}</td>
                                        <td>{inquiry.name}</td>
                                        <td>
                                            <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
                                        </td>
                                        <td>{inquiry.phone}</td>
                                        <td>{inquiry.subject || '-'}</td>
                                        <td style={{ maxWidth: '300px' }}>
                                            <div style={{ maxHeight: '100px', overflowY: 'auto' }}>
                                                {inquiry.message}
                                            </div>
                                        </td>
                                        <td>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleDelete(inquiry._id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                        No inquiries received yet.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Inquiries;
