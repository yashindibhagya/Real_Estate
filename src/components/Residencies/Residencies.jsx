import React, { useState } from 'react';
import { MdChevronLeft, MdChevronRight, MdKingBed, MdBathtub, MdCropSquare } from 'react-icons/md';
import { HiLocationMarker } from 'react-icons/hi';
import './Residencies.css';

const RealEstateResidencies = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const properties = [
        {
            image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
            name: "Luxury Villa Estate",
            price: "450,000",
            location: "Beverly Hills, CA",
            beds: 4,
            baths: 3,
            sqft: "3,200",
            detail: "Stunning modern villa with panoramic city views and premium finishes"
        },
        {
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
            name: "Modern Penthouse",
            price: "680,000",
            location: "Manhattan, NY",
            beds: 3,
            baths: 2,
            sqft: "2,800",
            detail: "Elegant penthouse in prime location with rooftop terrace access"
        },
        {
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
            name: "Coastal Paradise",
            price: "520,000",
            location: "Miami Beach, FL",
            beds: 5,
            baths: 4,
            sqft: "4,100",
            detail: "Beachfront property with private pool and stunning ocean views"
        },
        {
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
            name: "Urban Loft",
            price: "390,000",
            location: "Downtown Seattle",
            beds: 2,
            baths: 2,
            sqft: "1,850",
            detail: "Industrial-chic loft with exposed brick and modern amenities"
        },
        {
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
            name: "Garden Estate",
            price: "725,000",
            location: "San Francisco, CA",
            beds: 6,
            baths: 5,
            sqft: "5,500",
            detail: "Luxurious estate with landscaped gardens and wine cellar"
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % properties.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + properties.length) % properties.length);
    };

    const getVisibleCards = () => {
        const cards = [];
        for (let i = 0; i < 3; i++) {
            const index = (currentSlide + i) % properties.length;
            cards.push({ ...properties[index], originalIndex: index });
        }
        return cards;
    };

    return (
        <section className="residencies-section">
            <div className="residencies-background"></div>

            <div className="residencies-container">
                {/* Header */}
                <div className="residencies-header">
                    <div className="header-content">
                        <span className="residencies-tag">Featured Properties</span>
                        <h2 className="residencies-heading">
                            Discover Your
                            <span className="heading-highlight"> Dream Home</span>
                        </h2>
                        <p className="residencies-description">
                            Explore our handpicked collection of premium properties in prime locations
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="slider-controls">
                        <button
                            className="slider-button prev"
                            onClick={prevSlide}
                            aria-label="Previous property"
                        >
                            <MdChevronLeft size={24} />
                        </button>
                        <button
                            className="slider-button next"
                            onClick={nextSlide}
                            aria-label="Next property"
                        >
                            <MdChevronRight size={24} />
                        </button>
                    </div>
                </div>

                {/* Property Cards Slider */}
                <div className="slider-wrapper">
                    <div className="slider-track">
                        {getVisibleCards().map((property, index) => (
                            <div
                                key={`${property.originalIndex}-${index}`}
                                className={`property-card ${index === 1 ? 'center' : ''}`}
                            >
                                <div className="card-inner">
                                    {/* Image Container */}
                                    <div className="property-image-container">
                                        <img
                                            src={property.image}
                                            alt={property.name}
                                            className="property-image"
                                        />
                                        <div className="image-overlay"></div>

                                        {/* Featured Badge */}
                                        {index === 1 && (
                                            <div className="featured-badge">
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                    <path d="M8 1L10.09 5.26L14.18 5.27L10.64 8.14L11.82 12.02L8 9.77L4.18 12.02L5.36 8.14L1.82 5.27L5.91 5.26L8 1Z" fill="currentColor" />
                                                </svg>
                                                Featured
                                            </div>
                                        )}

                                        {/* Price Tag */}
                                        <div className="price-tag">
                                            <span className="price-currency">$</span>
                                            <span className="price-amount">{property.price}</span>
                                        </div>
                                    </div>

                                    {/* Card Content */}
                                    <div className="card-content">
                                        <div className="property-location">
                                            <HiLocationMarker size={16} />
                                            <span>{property.location}</span>
                                        </div>

                                        <h3 className="property-name">{property.name}</h3>

                                        <p className="property-description">{property.detail}</p>

                                        {/* Property Features */}
                                        <div className="property-features">
                                            <div className="feature-item">
                                                <MdKingBed size={18} />
                                                <span>{property.beds} Beds</span>
                                            </div>
                                            <div className="feature-divider"></div>
                                            <div className="feature-item">
                                                <MdBathtub size={18} />
                                                <span>{property.baths} Baths</span>
                                            </div>
                                            <div className="feature-divider"></div>
                                            <div className="feature-item">
                                                <MdCropSquare size={18} />
                                                <span>{property.sqft} sqft</span>
                                            </div>
                                        </div>

                                        {/* View Details Button */}
                                        <button className="view-details-button">
                                            <span>View Details</span>
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Slider Indicators */}
                <div className="slider-indicators">
                    {properties.map((_, index) => (
                        <button
                            key={index}
                            className={`indicator ${currentSlide === index ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                            aria-label={`Go to property ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RealEstateResidencies;