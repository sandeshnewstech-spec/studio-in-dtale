import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { getImageUrl } from '../utils/imageUtils';
import { FaBullseye, FaEye, FaStar, FaHandshake, FaLightbulb, FaLeaf, FaDraftingCompass, FaCouch, FaKey, FaChair, FaTools, FaBolt, FaCube, FaGem } from 'react-icons/fa';
import './About.css';

const Counter = ({ end, duration = 2000 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime = null;
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = currentTime - startTime;
            const percentage = Math.min(progress / duration, 1);

            setCount(Math.floor(end * percentage));

            if (progress < duration) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    }, [end, duration]);

    return <span>{count}+</span>;
};

const About = () => {
    const [about, setAbout] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeIndex, setActiveIndex] = useState(null);

    useEffect(() => {
        fetchAbout();
    }, []);

    const fetchAbout = async () => {
        try {
            const response = await api.get('/about');
            setAbout(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching about:', error);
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
        <div className="about-page">
            <div className="page-header">
                <div className="container">
                    <h1 className="fade-in">About Us</h1>
                    <p className="fade-in">Discover our story and vision</p>
                </div>
            </div>

            {about && (
                <section className="about-content-section section">
                    <div className="container">
                        <div className="about-main">
                            <div className="about-text-content">
                                <h2>{about.title}</h2>
                                <p className="lead">{about.description}</p>

                                <div className="about-stats">
                                    <div className="stat-item">
                                        <h3><Counter end={13} /></h3>
                                        <p>Years Experience</p>
                                    </div>
                                    <div className="stat-item">
                                        <h3><Counter end={350} /></h3>
                                        <p>Projects Completed</p>
                                    </div>
                                    <div className="stat-item">
                                        <h3><Counter end={350} /></h3>
                                        <p>Happy Clients</p>
                                    </div>
                                    <div className="stat-item">
                                        <h3><Counter end={25} /></h3>
                                        <p>Awards Won</p>
                                    </div>
                                </div>
                            </div>

                            {about.imageUrl && (
                                <div className="about-main-image-container">
                                    <div className="aesthetic-shape"></div>
                                    <div className="about-main-image">
                                        <img
                                            src={getImageUrl(about.imageUrl)}
                                            alt={about.title}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {about && (
                <section className="section">
                    <div className="container">
                        {(about.mission || about.vision) && (
                            <div className="mission-vision">
                                {about.mission && (
                                    <div className="mv-card">
                                        <div className="mv-icon"><FaBullseye /></div>
                                        <h3>Our Mission</h3>
                                        <p>{about.mission}</p>
                                    </div>
                                )}

                                {about.vision && (
                                    <div className="mv-card">
                                        <div className="mv-icon"><FaEye /></div>
                                        <h3>Our Vision</h3>
                                        <p>{about.vision}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="values-section">
                            <h2 className="section-title">Our Values</h2>
                            <div className="values-grid">
                                <div className="value-card">
                                    <div className="value-icon"><FaStar /></div>
                                    <h4>Excellence</h4>
                                    <p>We strive for excellence in every project, delivering exceptional quality and attention to detail.</p>
                                </div>
                                <div className="value-card">
                                    <div className="value-icon"><FaHandshake /></div>
                                    <h4>Collaboration</h4>
                                    <p>We work closely with our clients to understand their vision and bring it to life.</p>
                                </div>
                                <div className="value-card">
                                    <div className="value-icon"><FaLightbulb /></div>
                                    <h4>Innovation</h4>
                                    <p>We embrace creativity and innovation to create unique, modern design solutions.</p>
                                </div>
                                <div className="value-card">
                                    <div className="value-icon"><FaLeaf /></div>
                                    <h4>Sustainability</h4>
                                    <p>We prioritize sustainable practices and eco-friendly materials in our designs.</p>
                                </div>
                            </div>
                        </div>

                        {/* We Can Offer Section */}
                        <div className="offer-section">
                            <h2 className="section-title">We Can Offer</h2>
                            <div className="offer-grid">
                                {(about.services && about.services.length > 0 ? about.services : [
                                    { title: 'Architecture Design', description: 'Architectural services include two interrelated but distinct endeavors.', icon: 'FaDraftingCompass' },
                                    { title: 'Interior Design', description: "Design with collaborative efforts to deliver the client's ultimate vision.", icon: 'FaCouch' },
                                    { title: 'Turnkey Projects', description: 'Complete E2E Interior Design model, which is also commonly known as Turnkey.', icon: 'FaKey' },
                                    { title: 'Furniture Design', description: 'Furniture is an industrial or craft-based design used to support human activities.', icon: 'FaChair' },
                                    { title: 'AMC Services', description: 'AMC stands for Annual Maintenance Contract. We take care of all the things covered under AMC.', icon: 'FaTools' },
                                    { title: 'MEP Design', description: 'MEP stands for "mechanical, electrical & plumbing." MEP engineering is the science & art of planning.', icon: 'FaBolt' },
                                    { title: '3D Modeling', description: 'It provides visualization which helps in making your development process more proficient.', icon: 'FaCube' },
                                    { title: 'Artifacts', description: 'Artifact is the furnishing of a space with trending things that adds value to the ambience of your property.', icon: 'FaGem' }
                                ]).map((service, index) => {
                                    const iconMap = {
                                        'FaDraftingCompass': FaDraftingCompass,
                                        'FaCouch': FaCouch,
                                        'FaKey': FaKey,
                                        'FaChair': FaChair,
                                        'FaTools': FaTools,
                                        'FaBolt': FaBolt,
                                        'FaCube': FaCube,
                                        'FaGem': FaGem
                                    };
                                    const IconComponent = iconMap[service.icon] || FaDraftingCompass;
                                    const isDark = service.title.toLowerCase().includes('turnkey') || service.title.toLowerCase().includes('mep');
                                    const isUrl = service.icon && (service.icon.startsWith('http') || service.icon.startsWith('/'));
                                    const isActive = activeIndex === index;

                                    return (
                                        <div
                                            className={`offer-card ${isActive ? 'active-card' : ''}`}
                                            key={index}
                                            onClick={() => setActiveIndex(index)}
                                        >
                                            <div className="offer-icon-wrapper">
                                                {isUrl ? (
                                                    <img src={service.icon} alt={service.title} className="offer-icon-img" />
                                                ) : (
                                                    <IconComponent className="offer-icon" />
                                                )}
                                            </div>
                                            <h5>{service.title}</h5>
                                            <p>{service.description}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default About;
