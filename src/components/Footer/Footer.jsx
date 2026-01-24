import React from 'react'
import './Footer.css'

const Footer = () => {
    return (
        <section className="f-wrapper">
            <div className="paddings innerWidth f-container">

                {/* left side */}
                <div className="flexColStart f-left">
                    <div className="f-logo">
                        <span className="primaryText">Homyz</span>
                        <span className="orange-dot"></span>
                    </div>

                    <span className="secondaryText">
                        Our vision is to make all people <br /> the best place to live for them.
                    </span>
                </div>

                {/* right side */}
                <div className="flexColStart f-right">
                    <span className="primaryText">Information</span>
                    <span className="secondaryText">145 New York, NY 10004, USA</span>
                    <div className="flexCenter f-menu">
                        <span>Property</span>
                        <span>Services</span>
                        <span>Product</span>
                        <span>About Us</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer