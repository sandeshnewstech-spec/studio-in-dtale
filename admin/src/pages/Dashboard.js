import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import { FaImage, FaUsers, FaFolder, FaProjectDiagram, FaEnvelope } from 'react-icons/fa';

const Dashboard = () => {
    const [stats, setStats] = useState({
        banners: 0,
        team: 0,
        categories: 0,
        projects: 0,
        inquiries: 0,
    });
    const [recentInquiries, setRecentInquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [bannersRes, teamRes, categoriesRes, projectsRes, inquiriesRes] = await Promise.all([
                api.get('/banners'),
                api.get('/team'),
                api.get('/categories'),
                api.get('/projects'),
                api.get('/inquiries'),
            ]);

            setStats({
                banners: bannersRes.data.length,
                team: teamRes.data.length,
                categories: categoriesRes.data.length,
                projects: projectsRes.data.length,
                inquiries: inquiriesRes.data.length,
            });

            // Get recent 5 inquiries
            setRecentInquiries(inquiriesRes.data.slice(0, 5));
            setLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setLoading(false);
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
            <h2 style={{ marginBottom: '2rem' }}>Dashboard</h2>

            {/* Stats Grid */}
            {/* Stats Grid */}
            <div className="stats-grid">
                <Link to="/banners" className="stat-card-link">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(197, 160, 89, 0.15)', color: '#c5a059' }}><FaImage /></div>
                        <div className="stat-content">
                            <h3>{stats.banners}</h3>
                            <p>Banners</p>
                        </div>
                    </div>
                </Link>

                <Link to="/team" className="stat-card-link">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(197, 160, 89, 0.15)', color: '#c5a059' }}><FaUsers /></div>
                        <div className="stat-content">
                            <h3>{stats.team}</h3>
                            <p>Team Members</p>
                        </div>
                    </div>
                </Link>

                <Link to="/categories" className="stat-card-link">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(197, 160, 89, 0.15)', color: '#c5a059' }}><FaFolder /></div>
                        <div className="stat-content">
                            <h3>{stats.categories}</h3>
                            <p>Categories</p>
                        </div>
                    </div>
                </Link>

                <Link to="/projects" className="stat-card-link">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(197, 160, 89, 0.15)', color: '#c5a059' }}><FaProjectDiagram /></div>
                        <div className="stat-content">
                            <h3>{stats.projects}</h3>
                            <p>Projects</p>
                        </div>
                    </div>
                </Link>

                <Link to="/inquiries" className="stat-card-link">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(197, 160, 89, 0.15)', color: '#c5a059' }}><FaEnvelope /></div>
                        <div className="stat-content">
                            <h3>{stats.inquiries}</h3>
                            <p>Inquiries</p>
                        </div>
                    </div>
                </Link>
            </div>

            <style jsx>{`
                .stat-card-link {
                    text-decoration: none;
                    color: inherit;
                    display: block;
                    transition: transform 0.2s;
                }
                .stat-card-link:hover {
                    transform: translateY(-5px);
                }
            `}</style>

            {/* Recent Inquiries */}
            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">Recent Inquiries</h3>
                </div>
                {recentInquiries.length > 0 ? (
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Subject</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentInquiries.map((inquiry) => (
                                    <tr key={inquiry._id}>
                                        <td>{inquiry.name}</td>
                                        <td>{inquiry.email}</td>
                                        <td>{inquiry.subject}</td>
                                        <td>
                                            <span className={`badge badge-${inquiry.status === 'new' ? 'danger' : 'success'}`}>
                                                {inquiry.status}
                                            </span>
                                        </td>
                                        <td>{new Date(inquiry.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p style={{ padding: '1rem', textAlign: 'center', color: '#64748b' }}>
                        No inquiries yet
                    </p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
