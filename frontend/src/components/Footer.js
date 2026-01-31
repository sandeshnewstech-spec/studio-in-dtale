import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    const [contactInfo, setContactInfo] = useState(null);

    useEffect(() => {
        fetchContactInfo();
    }, []);

    const fetchContactInfo = async () => {
        try {
            const response = await api.get('/contact');
            setContactInfo(response.data);
        } catch (error) {
            console.error('Error fetching contact info:', error);
        }
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>STUDIO IN D-TALE</h3>
                        <p>Creating beautiful and functional spaces for modern living.</p>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/architecture-interior">Architecture & Interior</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {contactInfo && (
                        <div className="footer-section">
                            <h4>Address</h4>
                            <ul>
                                {/* <li><FaEnvelope style={{ marginRight: '8px' }} /> {contactInfo.email}</li>
                                <li><FaPhone style={{ marginRight: '8px' }} /> {contactInfo.phone}</li> */}
                                <li><FaMapMarkerAlt style={{ marginRight: '8px' }} /> {contactInfo.address}</li>
                            </ul>
                        </div>
                    )}

                    {/* {contactInfo?.socialMedia && (
                        <div className="footer-section">
                            <h4>Follow Us</h4>
                            <div className="social-links">
                                {contactInfo.socialMedia.facebook && (
                                    <a href={contactInfo.socialMedia.facebook} target="_blank" rel="noopener noreferrer">
                                        <FaFacebook />
                                    </a>
                                )}
                                {contactInfo.socialMedia.instagram && (
                                    <a href={contactInfo.socialMedia.instagram} target="_blank" rel="noopener noreferrer">
                                        <FaInstagram />
                                    </a>
                                )}
                                {contactInfo.socialMedia.twitter && (
                                    <a href={contactInfo.socialMedia.twitter} target="_blank" rel="noopener noreferrer">
                                        <FaTwitter />
                                    </a>
                                )}
                                {contactInfo.socialMedia.linkedin && (
                                    <a href={contactInfo.socialMedia.linkedin} target="_blank" rel="noopener noreferrer">
                                        <FaLinkedin />
                                    </a>
                                )}
                            </div>
                        </div>
                    )} */}
                </div>

                <div className="footer-bottom">
                    <a
                        href="https://www.instagram.com/studio_in_dtale/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="instagram-footer-link"
                        style={{ color: "#ffffff", fontSize: "35px" }}
                    >
                        On the ‘gram @studio_in_dtale
                    </a>
                    <p style={{ color: "#ffffff" }}>&copy; {new Date().getFullYear()} STUDIO IN D-TALE. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
