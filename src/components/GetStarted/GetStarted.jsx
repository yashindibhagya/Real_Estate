import React from 'react'
import './GetStarted.css'

const GetStarted = () => {
    return (
        <section className="g-wrapper">
            <div className="paddings innerWidth g-container">
                <div className="flexColCenter inner-container">
                    <span className='primaryText'>Get Started with Homzy</span>
                    <span className='secondaryText'>Start your journey to a better life with us</span>

                    <button className='button'>
                        <a href="mailto:yashindibhagya@gmail.com">
                            Get Started
                        </a>
                    </button>
                </div>
            </div>


        </section>
    )
}

export default GetStarted