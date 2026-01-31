import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { getImageUrl } from '../utils/imageUtils';
import './ArchitectureInterior.css';

const ArchitectureInterior = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching categories:', error);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loader"></div>
            </div>
        );
    }

    return (
        <div className="architecture-interior-page">
            <div className="page-header">
                <div className="container">
                    <h1 className="fade-in">Architecture & Interior</h1>
                    <p className="fade-in">Explore our diverse portfolio of design projects</p>
                </div>
            </div>

            <section className="categories-section section">
                <div className="container">
                    <div className="categories-grid">
                        {categories.map((category) => (
                            <Link
                                to={`/category/${category.slug}`}
                                key={category._id}
                                className="category-card"
                            >
                                <div className="category-image">
                                    <img
                                        src={getImageUrl(category.imageUrl)}
                                        alt={category.title}
                                    />
                                    <div className="category-overlay">
                                        <h3>{category.title}</h3>
                                        {category.description && <p>{category.description}</p>}
                                        <span className="view-projects-btn">View Projects →</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {categories.length === 0 && (
                        <div className="no-data">
                            <p>No categories available at the moment.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default ArchitectureInterior;
