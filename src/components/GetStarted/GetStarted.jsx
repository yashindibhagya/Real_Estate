import React from 'react'
import './GetStarted.css'
import { HiArrowUpRight } from 'react-icons/hi2'

const GetStarted = () => {
    return (
        <section className="g-wrapper">
            <div className="paddings innerWidth g-container">
                <div className="flexColCenter inner-container">
                    <h1 className='g-title'>START YOUR JOURNEY.</h1>
                    <p className='g-description'>
                        Explore elegant properties. Our collection features serene estates and lively lofts.
                    </p>

                    <button className='g-cta-button'>
                        <a href="mailto:yashindibhagya@gmail.com">
                            Get Started
                        </a>
                        <HiArrowUpRight className="g-arrow-icon" />
                    </button>
                </div>
            </div>
        </section>
    )
}

export default GetStarted