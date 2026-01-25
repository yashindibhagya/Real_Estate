import React from 'react'
import './Footer.css'
import { FaXTwitter } from 'react-icons/fa6'
import { FaFacebook, FaLinkedin } from 'react-icons/fa'

const Footer = () => {
    return (
        <section className="f-wrapper">
            <div className="paddings innerWidth f-container">
                {/* Top Section - Logo */}
                <div className="f-logo-section">
                    <div className="f-logo">
                        <div className="f-logo-icon">
                            <div className="f-icon-rectangle"></div>
                            <div className="f-icon-l-shape"></div>
                            <div className="f-icon-circle"></div>
                        </div>
                        <span className="f-logo-text">ELITE ESTATES</span>
                    </div>
                </div>

                {/* Middle Section - Navigation Links */}
                <div className="f-navigation">
                    <div className="f-nav-left">
                        <a href="#home">Home</a>
                        <a href="#projects">Projects</a>
                        <a href="#about">About</a>
                        <a href="#blog">Blog</a>
                    </div>
                    <div className="f-nav-right">
                        <a href="#contact">Get In Touch</a>
                        <a href="#terms">Terms & Privacy</a>
                    </div>
                </div>

                {/* Divider Line */}
                <div className="f-divider"></div>

                {/* Bottom Section - Copyright and Social Media */}
                <div className="f-bottom">
                    <div className="f-copyright">
                        <span>© 2025, All right reserved by nobility</span>
                    </div>
                    <div className="f-social">
                        <a href="#" aria-label="Twitter">
                            <FaXTwitter className="f-social-icon" />
                        </a>
                        <a href="#" aria-label="Facebook">
                            <FaFacebook className="f-social-icon" />
                        </a>
                        <a href="#" aria-label="LinkedIn">
                            <FaLinkedin className="f-social-icon" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer