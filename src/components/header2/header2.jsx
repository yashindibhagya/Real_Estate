import React from 'react'
import './header2.css'
import { HiArrowUpRight } from 'react-icons/hi2'

const NobleLivingHero = () => {
    return (
        <section className="noble-hero-wrapper">
            <div className="noble-hero-container">
                {/* Background Title - Blurred/Semi-transparent */}
                <h1 className="noble-hero-title">NOBLE LIVING</h1>

                {/* Main Content */}
                <div className="noble-content-wrapper">
                    {/* Content Container */}
                    <div className="noble-building-container">
                        {/* Info Card Overlay - Turquoise Blue Glassmorphism */}
                        <div className="noble-info-card">
                            <div className="noble-card-content">
                                <p className="noble-description">
                                    Discover a beautifully curated, stunning and modern properties designed for ultimate comfort and style.
                                </p>

                                <button className="noble-cta-button">
                                    <span>View All Projects</span>
                                    <HiArrowUpRight className="noble-arrow-icon" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default NobleLivingHero