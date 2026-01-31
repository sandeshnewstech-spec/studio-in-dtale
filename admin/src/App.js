import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { authService } from './services/authService';
import AdminLayout from './components/AdminLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Banners from './pages/Banners';
import About from './pages/About';
import Team from './pages/Team';
import Categories from './pages/Categories';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Inquiries from './pages/Inquiries';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    return authService.isAuthenticated() ? children : <Navigate to="/login" />;
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Dashboard />} />
                    <Route path="banners" element={<Banners />} />
                    <Route path="about" element={<About />} />
                    <Route path="team" element={<Team />} />
                    <Route path="categories" element={<Categories />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="inquiries" element={<Inquiries />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
