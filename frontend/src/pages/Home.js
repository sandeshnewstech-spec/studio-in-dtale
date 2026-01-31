import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import api from '../services/api';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './Home.css';



// Helper Component for Team Card
const TeamCard = ({ member, getImageUrl }) => {
    const [showFull, setShowFull] = useState(false);
    const isLong = member.description && member.description.length > 120;

    return (
        <div className="team-slide p-3">
            <div className="team-card card">
                <div className="team-image">
                    <img
                        src={getImageUrl(member.imageUrl)}
                        alt={member.name}
                        className="card-img"
                        style={{ height: '350px' }}
                    />
                </div>
                <div className="team-info card-body text-center">
                    <h3 className="card-title h4">{member.name}</h3>
                    <p className="team-designation" style={{ color: 'var(--accent)', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.8rem' }}>{member.designation}</p>

                    <div className="team-description-wrapper" style={{ position: 'relative' }}>
                        <div className={`team-description ${showFull ? 'expanded' : ''}`} style={{
                            maxHeight: '120px',
                            overflowY: showFull ? 'auto' : 'hidden',
                            marginBottom: '0.5rem'
                        }}>
                            <p className="team-description card-text" style={{ margin: 0 }}>
                                {showFull ? member.description : (isLong ? member.description.slice(0, 120) + '...' : member.description)}
                            </p>
                        </div>

                        {isLong && (
                            <button
                                onClick={() => setShowFull(!showFull)}
                                className="btn-link"
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--accent)',
                                    padding: '0',
                                    fontSize: '0.9rem',
                                    cursor: 'pointer',
                                    fontWeight: '600'
                                }}
                            >
                                {showFull ? 'Read Less' : 'Read More'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const Home = () => {
    const [banners, setBanners] = useState([]);
    const [about, setAbout] = useState(null);
    const [team, setTeam] = useState([]);
    const [contactInfo, setContactInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [formStatus, setFormStatus] = useState({ type: '', message: '' });



    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [bannersRes, aboutRes, teamRes, contactRes] = await Promise.all([
                api.get('/banners'),
                api.get('/about'),
                api.get('/team'),
                api.get('/contact'),
            ]);

            setBanners(bannersRes.data);
            setAbout(aboutRes.data);
            setTeam(teamRes.data);
            setContactInfo(contactRes.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus({ type: '', message: '' });

        try {
            await api.post('/inquiries', formData);
            setFormStatus({
                type: 'success',
                message: 'Thank you! Your inquiry has been submitted successfully. We will contact you soon.',
            });
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
            });
        } catch (error) {
            setFormStatus({
                type: 'error',
                message: 'Failed to submit inquiry. Please try again.',
            });
        }
    };

    const bannerSettings = {
        dots: true,
        infinite: true,
        speed: 1500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        fade: true,
        cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)',
        pauseOnHover: false,
        arrows: false,
    };

    const teamSettings = {
        dots: true,
        infinite: team.length > 3,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    infinite: team.length > 2,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    infinite: team.length > 1,
                },
            },
        ],
    };

    const getImageUrl = (url) => {
        if (!url) return '';
        if (url.startsWith('http')) return url;
        return `${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://52.66.134.139:5002'}${url}`;
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loader"></div>
            </div>
        );
    }

    return (
        <div className="home-page fade-in">
            {/* Intro/About Section with Logo - Placed above Banner */}
            <section className="about-section section" style={{ paddingBottom: '2rem', paddingTop: '2rem' }}>
                <div className="container">
                    <div className="about-content-wrapper" style={{ display: 'block', textAlign: 'center' }}>
                        {/* Centered Logo and Content */}
                        <div className="about-text-wrapper" style={{ padding: 0, maxWidth: '900px', margin: '0 auto' }}>
                            <div className="intro-logo" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
                                <img src="/studio-logo.png" alt="Studio In D-tale" style={{ width: '200px', display: 'block' }} />
                            </div>

                            <h2 className="section-title" style={{ marginBottom: '1.5rem', fontSize: '2.5rem', textAlign: 'center' }}>Studio In D-tale</h2>

                            <div className="about-description" style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
                                <p>
                                    Studio In D-tale (stylized as Studio-In-Dtale) is an Ahmedabad-based multidisciplinary architecture and interior design studio, established in 2013. Led by founding partners Dhara Shah, Pooja Shah, and Birju Shah, the studio is known for its experimental, art-driven, and materially expressive approach to design.
                                </p>
                                <p>
                                    With a growing portfolio of residential, commercial, hospitality, and retail projects, Studio In D-tale has emerged as one of the most influential design practices in India-consistently recognized by Architectural Digest India’s AD100 and other leading global design platforms.
                                </p>
                                <p>
                                    The studio approaches every project as a bespoke spatial narrative, shaped by the client’s aspirations, cultural context, and an evolving design language rooted in material honesty and craft.
                                </p>
                            </div>
                            <div style={{ width: '100%', height: '1px', background: '#e0e0e0', margin: '3rem auto 1rem', maxWidth: '80%' }}></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Banner Section */}
            <section className="banner-section">
                {banners.length > 0 && (
                    <Slider {...bannerSettings}>
                        {banners.map((banner) => (
                            <div key={banner._id} className="banner-slide">
                                <div className="banner-image-wrapper">
                                    <img
                                        src={getImageUrl(banner.imageUrl)}
                                        alt={banner.title || "Banner"}
                                        className="banner-bg-img"
                                    />
                                    <div className="banner-overlay">
                                        <div className="container">
                                            <div className="banner-content fade-up">
                                                <h1>{banner.title}</h1>
                                                <p>{banner.subtitle || banner.description}</p>
                                                {banner.link && (
                                                    <Link to={banner.link} className="btn btn-primary">
                                                        Discover More
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                )}
            </section>

            {/* About Section */}
            {about && (
                <section className="about-section section">
                    <div className="about-bg-watermark">STUDIO</div>
                    <div className="container">
                        <div className="about-content-wrapper">
                            <div className="about-image-wrapper slide-in-right">
                                {about.imageUrl && (
                                    <>
                                        <div className="image-frame"></div>
                                        <img
                                            src={getImageUrl(about.imageUrl)}
                                            alt={about.title}
                                            className="about-img"
                                        />
                                    </>
                                )}
                            </div>
                            <div className="about-text-wrapper slide-in-left">
                                <h2 className="section-title text-left">About Studio In D-tale</h2>
                                {about.description && (
                                    <div className="about-mission" style={{ marginBottom: '1.5rem' }}>
                                        <p>
                                            {about.description?.slice(0, 500)}
                                            {about.description?.length > 500 ? '...' : ''}
                                        </p>
                                    </div>
                                )}
                                <Link to="/about" className="btn btn-primary mt-2">
                                    Read More
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Our Philosophy Section */}
            <section className="philosophy-section section">
                <div className="container">
                    <h2 className="section-title text-center fade-in-up">Our Philosophy</h2>
                    <p className="section-description text-center fade-in-up delay-100" style={{ maxWidth: '900px', margin: '0 auto 3rem' }}>
                        At Studio In D-tale, design is experiential, intuitive, and deeply material-driven. The studio avoids confirmative styles, believing there is no single path to good design—only honest responses to people, place, and purpose.
                    </p>

                    <div className="philosophy-grid">
                        {/* Card 1 */}
                        <div className="philosophy-card fade-in-up delay-200">
                            <div className="philosophy-icon">
                                <img src="/Material Exploration icon.png" alt="Material Exploration" />
                            </div>
                            <h3>Material Exploration</h3>
                            <p>
                                The studio has a strong affinity for raw, honest materials. Lime plaster, exposed brick, concrete, brass, birch ply, metal, and stone are explored not as finishes, but as structural and emotional elements that age gracefully over time.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="philosophy-card fade-in-up delay-300">
                            <div className="philosophy-icon">
                                <img src="/Art-Centric Spaces icon.png" alt="Art-Centric Spaces" />
                            </div>
                            <h3>Art-Centric Spaces</h3>
                            <p>
                                Many Studio In D-tale projects are conceived as architectural canvases—spaces that house and celebrate art without overpowering everyday living. Sculptures, curated artworks, and handcrafted textiles are seamlessly integrated into the architectural framework.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="philosophy-card fade-in-up delay-400">
                            <div className="philosophy-icon">
                                <img src="/Modern Indian Craft icon.png" alt="Modern Indian Craft" />
                            </div>
                            <h3>Modern Indian Craft</h3>
                            <p>
                                Traditional Indian techniques such as handcrafted thread-work, woven cane, and artisanal textiles are reinterpreted through a modern lens. The studio actively experiments with merging craft traditions with contemporary forms and industrial materials.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="philosophy-card fade-in-up delay-500">
                            <div className="philosophy-icon">
                                <img src="/An Ever-Evolving Language.png" alt="An Ever-Evolving Language" />
                            </div>
                            <h3>An Ever-Evolving Language</h3>
                            <p>
                                Design at Studio In D-tale is fluid, experimental, and responsive. Each project is treated as a unique opportunity to explore new materials, ideas, and spatial expressions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>


            {/* Team Section */}
            {team.length > 0 && (
                <section className="team-section section">
                    <div className="container">
                        <h2 className="section-title fade-in-up">Founders</h2>
                        <div className="fade-in-up delay-200">
                            <Slider {...teamSettings}>
                                {team.map((member) => (
                                    <TeamCard key={member._id} member={member} getImageUrl={getImageUrl} />
                                ))}
                            </Slider>
                        </div>
                    </div>
                </section>
            )}

            {/* Awards Section */}
            <section className="awards-section section" style={{ position: 'relative', overflow: 'hidden' }}>
                <div className="about-bg-watermark" style={{ left: 'auto', right: '-5%' }}>AWARDS</div>
                <div className="container">
                    <div className="about-content-wrapper">
                        {/* Image Side (Left) */}
                        <div className="about-image-wrapper slide-in-right">
                            <div className="image-frame" style={{ display: 'none' }}></div>
                            <img
                                src="/awards.jpeg"
                                alt="Awards and Recognition"
                                className="about-img"
                                style={{
                                    borderRadius: '20px',
                                    height: 'auto',
                                    width: '100%',
                                    objectFit: 'contain',
                                    boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
                                }}
                            />
                        </div>

                        {/* Content Side (Right) */}
                        <div className="about-text-wrapper slide-in-left">
                            <h2 className="section-title text-center">Awards & Honors</h2>
                            <p className="about-description">
                                Studio In D-tale has received numerous national and international accolades, reflecting its consistent contribution to contemporary architecture and interior design.
                            </p>

                            <div className="about-mission" style={{ padding: '2rem' }}>
                                <div className="awards-content">
                                    <h3 className="section-subtitle color-primary" style={{ marginTop: 0 }}>Major Awards (2023–2026)</h3>
                                    <ul className="awards-list">
                                        <li>
                                            <div className="award-item">
                                                <strong>AD100 – Architectural Digest India (2023, 2024, 2025, 2026)</strong>
                                                <p>Recognised among the 100 most influential architecture and interior design firms in South Asia.</p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="award-item">
                                                <strong>GROHE Bath and Design Awards (2024)</strong>
                                                <p>Winner for a residential bath space in Ahmedabad.</p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="award-item">
                                                <strong>Trends Excellence Awards (2023)</strong>
                                                <p>Winner – Interior Design (Residential).</p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="award-item">
                                                <strong>The D-List by Hansgrohe (2022, 2023)</strong>
                                                <p>Recognised for excellence in craftsmanship and spatial innovation.</p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="award-item">
                                                <strong>GoodHomes D-List Awardee</strong>
                                            </div>
                                        </li>
                                    </ul>

                                    <h3 className="section-subtitle color-primary mt-4">Regional & Zonal Awards</h3>
                                    <ul className="awards-list simple-list">
                                        <li>Zonal Winner – Residential Multi-Dwelling (2012–13)</li>
                                        <li>Zonal Runner-Up – Residential Multi-Dwelling (2010–11, 2017–18)</li>
                                        <li>Zonal Winner – Residential Single Dwelling (2019–20)</li>
                                        <li>Commendations for Retail (2016–17, 2022–23)</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Press Section */}
            <section className="press-section section">
                <div className="container">
                    <h2 className="section-title text-center fade-in-up">Press & Features</h2>
                    <p className="section-description text-center fade-in-up delay-100" style={{ maxWidth: '800px', margin: '0 auto 3rem' }}>
                        Studio In D-tale has been widely featured in leading national publications:
                    </p>

                    <div className="press-grid">
                        <div className="press-card fade-in-up delay-200">
                            <h3>Architectural Digest India (AD100 Series)</h3>
                            <p>Recognised as one of Ahmedabad’s leading firms shaping the design conversation.</p>
                        </div>
                        <div className="press-card fade-in-up delay-300">
                            <h3>Elle Decor India</h3>
                            <p>Featured projects highlighting light-filled apartments, double-height spaces, and material sophistication.</p>
                        </div>
                        <div className="press-card fade-in-up delay-400">
                            <h3>Design Pataki</h3>
                            <p>Featured for contemporary office and workspace design blending Wabi-Sabi and Mid-Century Modern aesthetics.</p>
                        </div>
                        <div className="press-card fade-in-up delay-500">
                            <h3>Femina India</h3>
                            <p>Profiled as an avant-garde studio pushing creative boundaries.</p>
                        </div>
                    </div>
                </div>
            </section>
            <div className="about-text-wrapper" style={{ padding: 0, maxWidth: '900px', margin: '0 auto' }}>
                <div className="intro-logo" style={{ marginBottom: '1rem', marginTop: '5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
                    <img src="/studio-logo.png" alt="Studio In D-tale" style={{ width: '300px', display: 'block' }} />
                </div>
            </div>
            {/* Contact & Inquiry Section */}

        </div>
    );
};

export default Home;
