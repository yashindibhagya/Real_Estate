import React from 'react'
import './Contact.css'
import { MdCall } from 'react-icons/md'

const Contact = () => {
    return (
        <section className="c-wrapper">
            <div className="padddings innerWidth flexCenter c-container">
                {/* left side */}
                <div className="flexColStart c-left">
                    <span className='orangeText'>Our Contact</span>
                    <span className='primaryText'>Easy to Contact Us</span>
                    <span className='secondaryText'>We always ready to help by providing the best services by belive a good blace to live can make your life better</span>

                    <div className="flexColStart contactModes">
                        {/* first row */}
                        <div className="flexColStart row">
                            <div className="flexColCenter mode">
                                <div className="flexStart">
                                    <div className="flexCenter icon">
                                        <MdCall size={25} />

                                        1.42
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* right side */}
                <div className="c-right">
                    <div className="image-container">
                        <img src="./02.jpeg" alt="" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact