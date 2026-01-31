import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

import api from '../services/api';
import { getImageUrl } from '../utils/imageUtils';
import { FaMapMarkerAlt, FaRulerCombined, FaCalendarAlt, FaUser, FaLayerGroup, FaQuoteLeft } from 'react-icons/fa';
import './ProjectDetails.css';

const ProjectDetails = () => {
    const { slug } = useParams();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const response = await api.get(`/projects`);
                const foundProject = response.data.find(p => p.slug === slug);
                setProject(foundProject);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching project:', error);
                setLoading(false);
            }
        };

        fetchProject();
    }, [slug]);

    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const openLightbox = (index) => {
        setCurrentImageIndex(index);
        setLightboxOpen(true);
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
    };

    const nextImage = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
    };

    // Close lightbox on Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') setCurrentImageIndex((prev) => (prev + 1) % (project?.images?.length || 1));
            if (e.key === 'ArrowLeft') setCurrentImageIndex((prev) => (prev - 1 + (project?.images?.length || 1)) % (project?.images?.length || 1));
        };
        if (lightboxOpen) window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxOpen, project]);

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loader"></div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="project-details-page">
                <div className="container">
                    <div className="no-data">
                        <h2>Project not found</h2>
                        <Link to="/architecture-interior" className="btn btn-primary">
                            Back to Categories
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="project-details-page">
            <div
                className="page-header"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${getImageUrl(project.thumbnailUrl)})`
                }}
            >
                <div className="container">
                    <h1 className="fade-in">{project.title}</h1>
                    <Link to={`/category/${project.category?.slug}`} className="back-link">
                        ← Back to {project.category?.title}
                    </Link>
                </div>
            </div>

            <section className="project-content section">
                <div className="container">
                    {/* Gallery Grid */}
                    <div className="project-gallery-grid fade-in-up">
                        {project.images && project.images.length > 0 ? (
                            <div className="gallery-grid">
                                {project.images.map((image, index) => (
                                    <div
                                        key={index}
                                        className="gallery-item"
                                        onClick={() => openLightbox(index)}
                                    >
                                        <img
                                            src={getImageUrl(image)}
                                            alt={`${project.title} - ${index + 1}`}
                                            loading="lazy"
                                        />
                                        <div className="gallery-overlay">
                                            <span>View Fullscreen</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="single-image-hero">
                                <img
                                    src={getImageUrl(project.thumbnailUrl)}
                                    alt={project.title}
                                />
                            </div>
                        )}
                    </div>

                    {/* Lightbox Modal */}
                    {lightboxOpen && project.images && (
                        <div className="lightbox-overlay" onClick={closeLightbox}>
                            <button className="lightbox-close" onClick={closeLightbox}>×</button>
                            <div className="lightbox-content" onClick={e => e.stopPropagation()}>
                                <button className="lightbox-prev" onClick={prevImage}>❮</button>
                                <img
                                    src={getImageUrl(project.images[currentImageIndex])}
                                    alt="Fullscreen view"
                                    className="lightbox-img"
                                />
                                <button className="lightbox-next" onClick={nextImage}>❯</button>
                                <div className="lightbox-counter">
                                    {currentImageIndex + 1} / {project.images.length}
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="project-layout-grid">
                        {/* Main Description */}
                        <div className="project-main-content">
                            <div className="project-description-card card">
                                <div className="card-body">
                                    <div className="quote-icon"><FaQuoteLeft /></div>
                                    <h2>Design Philosophy</h2>
                                    <p className="lead-text">{project.description}</p>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Metadata */}
                        <div className="project-sidebar">
                            <div className="project-info-card card">
                                <div className="card-body">
                                    <h3>Project Details</h3>
                                    <div className="info-list">
                                        {project.location && (
                                            <div className="info-item">
                                                <div className="info-icon"><FaMapMarkerAlt /></div>
                                                <div className="info-content">
                                                    <span className="info-label">Location</span>
                                                    <span className="info-value">{project.location}</span>
                                                </div>
                                            </div>
                                        )}
                                        {project.area && (
                                            <div className="info-item">
                                                <div className="info-icon"><FaRulerCombined /></div>
                                                <div className="info-content">
                                                    <span className="info-label">Area</span>
                                                    <span className="info-value">{project.area}</span>
                                                </div>
                                            </div>
                                        )}
                                        {project.year && (
                                            <div className="info-item">
                                                <div className="info-icon"><FaCalendarAlt /></div>
                                                <div className="info-content">
                                                    <span className="info-label">Year</span>
                                                    <span className="info-value">{project.year}</span>
                                                </div>
                                            </div>
                                        )}
                                        {project.client && (
                                            <div className="info-item">
                                                <div className="info-icon"><FaUser /></div>
                                                <div className="info-content">
                                                    <span className="info-label">Client</span>
                                                    <span className="info-value">{project.client}</span>
                                                </div>
                                            </div>
                                        )}
                                        {project.category && (
                                            <div className="info-item">
                                                <div className="info-icon"><FaLayerGroup /></div>
                                                <div className="info-content">
                                                    <span className="info-label">Category</span>
                                                    <span className="info-value">{project.category.title}</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="project-cta-section mt-4 fade-in-up">
                        <div className="project-cta-inner">
                            <h3>Inspired by this project?</h3>
                            <p>Let us help you create your dream space.</p>
                            <Link to="/contact" className="btn btn-primary btn-lg">
                                Start Your Project
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProjectDetails;
