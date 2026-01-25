import React, { useState } from 'react';
import { MdCall, MdVideoCall, MdEmail } from 'react-icons/md';
import { HiChatBubbleBottomCenterText } from 'react-icons/hi2';
import './Contact.css';

const RealEstateContact = () => {
    const [hoveredCard, setHoveredCard] = useState(null);

    const contactMethods = [
        {
            icon: <MdCall size={28} />,
            title: "Call",
            detail: "+94 11 234 5678",
            buttonText: "Call Now",
            action: "tel:+94112345678"
        },
        {
            icon: <HiChatBubbleBottomCenterText size={28} />,
            title: "Chat",
            detail: "Live Chat Support",
            buttonText: "Chat Now",
            action: "#chat"
        },
        {
            icon: <MdVideoCall size={28} />,
            title: "Video Call",
            detail: "Virtual Property Tour",
            buttonText: "Schedule Call",
            action: "#video"
        },
        {
            icon: <MdEmail size={28} />,
            title: "Email",
            detail: "info@realestate.com",
            buttonText: "Send Email",
            action: "mailto:info@realestate.com"
        }
    ];

    return (
        <section className="contact-section">
            <div className="contact-background"></div>

            <div className="contact-container">
                <div className="contact-grid">

                    {/* Left Side - Content */}
                    <div className="contact-content">
                        <div className="content-wrapper">
                            <span className="contact-tag">Get In Touch</span>

                            <h2 className="contact-heading">
                                Easy to Contact Us
                            </h2>

                            <p className="contact-description">
                                We're always ready to help by providing the best services.
                                Whether you're looking to buy, sell, or invest, our team of
                                experts is here to guide you through every step of your
                                real estate journey.
                            </p>

                            {/* Contact Methods Grid */}
                            <div className="contact-methods">
                                {contactMethods.map((method, index) => (
                                    <div
                                        key={index}
                                        className={`contact-card ${hoveredCard === index ? 'hovered' : ''}`}
                                        onMouseEnter={() => setHoveredCard(index)}
                                        onMouseLeave={() => setHoveredCard(null)}
                                    >
                                        <div className="card-content">
                                            <div className="card-header">
                                                <div className="contact-icon">
                                                    {method.icon}
                                                </div>
                                                <div className="contact-info">
                                                    <h3 className="contact-title">{method.title}</h3>
                                                    <p className="contact-detail">{method.detail}</p>
                                                </div>
                                            </div>

                                            <a
                                                href={method.action}
                                                className="contact-button"
                                            >
                                                <span>{method.buttonText}</span>
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </a>
                                        </div>
                                        <div className="card-shine"></div>
                                    </div>
                                ))}
                            </div>

                            {/* Additional Info */}
                            <div className="contact-additional">
                                <div className="additional-item">
                                    <div className="additional-icon">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="currentColor" strokeWidth="2" />
                                            <path d="M10 6V10L13 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="additional-title">Office Hours</p>
                                        <p className="additional-text">Mon - Sat: 9AM - 6PM</p>
                                    </div>
                                </div>

                                <div className="additional-item">
                                    <div className="additional-icon">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <path d="M10 10C11.6569 10 13 8.65685 13 7C13 5.34315 11.6569 4 10 4C8.34315 4 7 5.34315 7 7C7 8.65685 8.34315 10 10 10Z" stroke="currentColor" strokeWidth="2" />
                                            <path d="M10 18C10 18 16 13 16 8C16 4.68629 13.3137 2 10 2C6.68629 2 4 4.68629 4 8C4 13 10 18 10 18Z" stroke="currentColor" strokeWidth="2" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="additional-title">Location</p>
                                        <p className="additional-text">Colombo, Sri Lanka</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Image */}
                    <div className="contact-image-section">
                        <div className="image-decoration"></div>
                        <div className="contact-image-wrapper">
                            {/* Floating Stats Container */}
                            <div className="stats-container">
                                <div className="floating-stat stat-1">
                                    <div className="stat-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor" />
                                        </svg>
                                    </div>
                                    <div className="stat-content">
                                        <p className="stat-number">4.9/5</p>
                                        <p className="stat-label">Client Rating</p>
                                    </div>
                                </div>

                                <div className="floating-stat stat-2">
                                    <div className="stat-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div className="stat-content">
                                        <p className="stat-number">1000+</p>
                                        <p className="stat-label">Happy Clients</p>
                                    </div>
                                </div>
                            </div>

                            <div className="image-frame">
                                <img
                                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                                    alt="Real Estate Office"
                                    className="contact-image"
                                />
                                <div className="image-gradient"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RealEstateContact;