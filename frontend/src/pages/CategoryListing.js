import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { getImageUrl } from '../utils/imageUtils';
import './CategoryListing.css';

const CategoryListing = () => {
    const { slug } = useParams();
    const [category, setCategory] = useState(null);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCategoryAndProjects();
    }, [slug]);

    const fetchCategoryAndProjects = async () => {
        try {
            // Fetch all categories to find the one with matching slug
            const categoriesRes = await api.get('/categories');
            const foundCategory = categoriesRes.data.find(cat => cat.slug === slug);

            if (foundCategory) {
                setCategory(foundCategory);

                // Fetch projects for this category
                const projectsRes = await api.get(`/projects?category=${foundCategory._id}`);
                setProjects(projectsRes.data);
            }

            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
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

    if (!category) {
        return (
            <div className="category-listing-page">
                <div className="container">
                    <div className="no-data">
                        <h2>Category not found</h2>
                        <Link to="/architecture-interior" className="btn btn-primary">
                            Back to Categories
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="category-listing-page">
            <div className="page-header">
                <div className="container">
                    <h1 className="fade-in">{category.title}</h1>
                    {category.description && <p className="fade-in">{category.description}</p>}
                    <Link to="/architecture-interior" className="back-link">
                        ← Back to Categories
                    </Link>
                </div>
            </div>

            <section className="projects-section section">
                <div className="container">
                    {projects.length > 0 ? (
                        <div className="projects-grid">
                            {projects.map((project) => (
                                <Link
                                    to={`/project/${project.slug}`}
                                    key={project._id}
                                    className="project-card"
                                >
                                    <div className="project-image">
                                        <img
                                            src={getImageUrl(project.thumbnailUrl)}
                                            alt={project.title}
                                        />
                                    </div>
                                    <div className="project-info">
                                        <h3>{project.title}</h3>
                                        <p>{project.shortDescription}</p>
                                        <span className="view-details-btn">View Details →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="no-data">
                            <p>No projects available in this category yet.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default CategoryListing;
