import React, { useState } from 'react';
import { MdOutlineArrowDropDown, MdHome, MdTrendingUp, MdEmojiEvents } from 'react-icons/md';
import { HiShieldCheck } from 'react-icons/hi';
import './Value.css';

const RealEstateValue = () => {
    const [expandedIndex, setExpandedIndex] = useState(0);

    const data = [
        {
            icon: <HiShieldCheck size={24} />,
            heading: "Best Interest Rates",
            detail: "Enjoy competitive financing options with transparent pricing. We work with leading financial institutions to secure the best rates for your property investment."
        },
        {
            icon: <MdHome size={24} />,
            heading: "Premium Properties",
            detail: "Exclusive access to carefully curated properties in prime locations. Every listing is verified and meets our strict quality standards for your peace of mind."
        },
        {
            icon: <MdTrendingUp size={24} />,
            heading: "Investment Potential",
            detail: "Make informed decisions with our market analysis and growth projections. We help you identify properties with strong appreciation potential."
        },
        {
            icon: <MdEmojiEvents size={24} />,
            heading: "Trusted Expertise",
            detail: "Over 15 years of experience in real estate. Our team of certified professionals guides you through every step of your property journey."
        }
    ];

    return (
        <section className="real-estate-value">
            <div className="background-pattern"></div>

            <div className="value-container">
                <div className="value-grid">

                    {/* Left Side - Image Section */}
                    <div className="image-section">
                        <div className="image-glow"></div>
                        <div className="image-wrapper">
                            <div className="image-overlay"></div>
                            <img
                                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80"
                                alt="Luxury Real Estate Property"
                                className="property-image"
                            />

                            {/* Property Badge */}
                            <div className="property-badge">
                                <div className="badge-icon">
                                    <MdEmojiEvents size={28} />
                                </div>
                                <div className="badge-content">
                                    <div className="badge-number">500+</div>
                                    <div className="badge-text">Properties Sold</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Content Section */}
                    <div className="content-section">
                        <div className="content-header">
                            <span className="section-tag">Our Value Proposition</span>

                            <h2 className="main-heading">
                                Exceptional Value for
                                <span className="heading-accent"> Your Investment</span>
                            </h2>

                            <p className="main-description">
                                We provide comprehensive real estate solutions tailored to your needs.
                                From finding your dream home to securing the best investment properties,
                                our expertise ensures you make confident decisions.
                            </p>
                        </div>

                        {/* Accordion */}
                        <div className="value-accordion">
                            {data.map((item, index) => (
                                <div
                                    key={index}
                                    className={`accordion-card ${expandedIndex === index ? 'expanded' : ''}`}
                                    onClick={() => setExpandedIndex(expandedIndex === index ? -1 : index)}
                                >
                                    <div className="card-highlight"></div>

                                    <div className="accordion-header">
                                        <div className={`icon-container ${expandedIndex === index ? 'active' : ''}`}>
                                            {item.icon}
                                        </div>

                                        <h3 className="accordion-title">
                                            {item.heading}
                                        </h3>

                                        <div className={`arrow-container ${expandedIndex === index ? 'rotated' : ''}`}>
                                            <MdOutlineArrowDropDown size={20} />
                                        </div>
                                    </div>

                                    <div className={`accordion-content ${expandedIndex === index ? 'show' : ''}`}>
                                        <p className="accordion-text">
                                            {item.detail}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CTA Section */}
                        <div className="cta-section">
                            <button className="primary-button">
                                <span>Schedule a Consultation</span>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button className="secondary-button">
                                View Properties
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RealEstateValue;