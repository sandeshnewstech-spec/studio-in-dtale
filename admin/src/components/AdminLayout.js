import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';
import {
    FaChartLine,
    FaImages,
    FaInfoCircle,
    FaUsers,
    FaFolder,
    FaProjectDiagram,
    FaPhone,
    FaEnvelope,
    FaSignOutAlt,
    FaBars
} from 'react-icons/fa';

const AdminLayout = () => {
    const [sidebarVisible, setSidebarVisible] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const user = authService.getCurrentUser();

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    const menuItems = [
        { path: '/', label: 'Dashboard', icon: <FaChartLine /> },
        { path: '/banners', label: 'Banners', icon: <FaImages /> },
        { path: '/about', label: 'About Us', icon: <FaInfoCircle /> },
        { path: '/team', label: 'Team', icon: <FaUsers /> },
        { path: '/categories', label: 'Categories', icon: <FaFolder /> },
        { path: '/projects', label: 'Projects', icon: <FaProjectDiagram /> },
        { path: '/contact', label: 'Contact', icon: <FaPhone /> },
        { path: '/inquiries', label: 'Inquiries', icon: <FaEnvelope /> },
    ];

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <aside className={`admin-sidebar ${sidebarVisible ? 'mobile-visible' : 'mobile-hidden'}`}>
                <div className="sidebar-header">
                    <img src="/logo.svg" alt="STUDIO IN D TALE" className="sidebar-logo" style={{ height: '60px', maxWidth: '100%', display: 'block', margin: '0 auto' }} />
                </div>
                <nav className="sidebar-menu">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
                            onClick={() => setSidebarVisible(false)}
                        >
                            <span className="menu-item-icon">{item.icon}</span>
                            <span>{item.label}</span>
                        </Link>
                    ))}
                    <button
                        onClick={handleLogout}
                        className="menu-item"
                        style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', marginTop: 'auto' }}
                    >
                        <span className="menu-item-icon"><FaSignOutAlt /></span>
                        <span>Logout</span>
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <div className={`admin-main ${sidebarVisible ? '' : 'sidebar-hidden'}`}>
                {/* Header */}
                <header className="admin-header">
                    <div className="header-left">
                        <button
                            className="mobile-menu-btn"
                            onClick={() => setSidebarVisible(!sidebarVisible)}
                        >
                            <FaBars />
                        </button>
                        <h1 className="header-title">STUDIO IN D TALE CMS</h1>
                    </div>
                    <div className="header-right">
                        <div className="user-info">
                            <div className="user-avatar">
                                {user?.name?.charAt(0) || 'A'}
                            </div>
                            <span>{user?.name || 'Admin'}</span>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="admin-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
