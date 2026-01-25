import React, { useState, useEffect, useRef } from 'react';
import { MdMenu, MdClose, MdCall } from 'react-icons/md';
import './Header.css';

const RealEstateHeader = () => {
    const [menuOpened, setMenuOpened] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const menuRef = useRef(null);
    const menuIconRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                menuOpened &&
                menuRef.current &&
                menuIconRef.current &&
                !menuRef.current.contains(event.target) &&
                !menuIconRef.current.contains(event.target)
            ) {
                setMenuOpened(false);
            }
        };

        if (menuOpened) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [menuOpened]);

    const closeMenu = () => {
        setMenuOpened(false);
    };

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <nav className="header-container">
                {/* Logo */}
                <div className="header-logo">
                    <div className="logo-icon">
                        <div className="icon-rectangle"></div>
                        <div className="icon-l-shape"></div>
                        <div className="icon-circle"></div>
                    </div>
                    <div className="logo-text">
                        <span className="logo-name">Elite</span>
                        <span className="logo-subtitle">Estates</span>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <div className="nav-menu desktop-menu">
                    <a href="#home" className="nav-link">
                        Home
                    </a>
                    <a href="#residencies" className="nav-link">
                        Properties
                    </a>
                    <a href="#values" className="nav-link">
                        Our Values
                    </a>
                    <a href="#contact" className="nav-link">
                        Contact
                    </a>
                    <a href="#about" className="nav-link">
                        About Us
                    </a>
                </div>

                {/* CTA Buttons */}
                <div className="header-actions desktop-menu">
                    <a href="tel:+94112345678" className="action-phone">
                        <MdCall size={18} />
                        <span>+94 11 234 5678</span>
                    </a>
                    <button className="action-button">
                        Schedule Tour
                    </button>
                </div>

                {/* Mobile Menu Icon */}
                <button
                    className="mobile-menu-icon"
                    ref={menuIconRef}
                    onClick={() => setMenuOpened(!menuOpened)}
                    aria-label="Toggle menu"
                >
                    {menuOpened ? <MdClose size={28} /> : <MdMenu size={28} />}
                </button>

                {/* Mobile Navigation */}
                <div
                    className={`mobile-nav ${menuOpened ? 'open' : ''}`}
                    ref={menuRef}
                >
                    <div className="mobile-nav-header">
                        <div className="mobile-logo">
                            <div className="logo-icon">
                                <div className="icon-rectangle"></div>
                                <div className="icon-l-shape"></div>
                                <div className="icon-circle"></div>
                            </div>
                            <div className="logo-text">
                                <span className="logo-name">Elite</span>
                                <span className="logo-subtitle">Estates</span>
                            </div>
                        </div>
                        <button
                            className="mobile-close-button"
                            onClick={closeMenu}
                            aria-label="Close menu"
                        >
                            <MdClose size={24} />
                        </button>
                    </div>

                    <div className="mobile-nav-links">
                        <a href="#home" className="mobile-nav-link" onClick={closeMenu}>
                            <span>Home</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                        <a href="#residencies" className="mobile-nav-link" onClick={closeMenu}>
                            <span>Properties</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                        <a href="#values" className="mobile-nav-link" onClick={closeMenu}>
                            <span>Our Values</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                        <a href="#contact" className="mobile-nav-link" onClick={closeMenu}>
                            <span>Contact</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                        <a href="#about" className="mobile-nav-link" onClick={closeMenu}>
                            <span>About Us</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                    </div>

                    <div className="mobile-nav-footer">
                        <a href="tel:+94112345678" className="mobile-phone">
                            <MdCall size={20} />
                            <div>
                                <p className="phone-label">Call Us</p>
                                <p className="phone-number">+94 11 234 5678</p>
                            </div>
                        </a>
                        <button className="mobile-cta-button" onClick={closeMenu}>
                            Schedule a Tour
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                {menuOpened && (
                    <div
                        className="mobile-overlay"
                        onClick={() => setMenuOpened(false)}
                    ></div>
                )}
            </nav>
        </header>
    );
};

export default RealEstateHeader;