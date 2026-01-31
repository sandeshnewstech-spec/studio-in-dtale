import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import './Login.css';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await authService.login(formData.email, formData.password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-split">
                    {/* Left: Login Form */}
                    <div className="login-form-wrapper">
                        <div className="login-header">
                            <h2 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: 'bold' }}>Welcome Back</h2>
                            <p style={{ color: 'var(--text-secondary)' }}>Login to manage STUDIO IN D TALE</p>
                        </div>

                        <form onSubmit={handleSubmit} className="login-form">
                            {error && <div className="alert alert-danger">{error}</div>}

                            <div className="form-group">
                                <label className="form-label">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="admin@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                style={{ width: '100%', marginTop: '1rem' }}
                                disabled={loading}
                            >
                                {loading ? 'Logging in...' : 'Sign In'}
                            </button>
                        </form>

                        <div className="login-footer">
                            <p className="text-sm text-secondary">Is your portfolio up to date?</p>
                        </div>
                    </div>

                    {/* Right: Image */}
                    <div className="login-image-wrapper">
                        <div className="login-image-overlay">
                            <h3>STUDIO IN D TALE</h3>
                            <p>Crafting Timeless Interiors</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
