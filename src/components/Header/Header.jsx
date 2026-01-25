import React, { useState, useEffect, useRef } from 'react'
import './Header.css'
import { BiMenuAltRight } from 'react-icons/bi'

const Header = () => {
    const [menuOpened, setMenuOpened] = useState(false);
    const menuRef = useRef(null);
    const menuIconRef = useRef(null);

    const getMenuStyles = (menuOpened) => {
        if (document.documentElement.clientWidth <= 800) {
            return {
                right: !menuOpened && "-100%"
            }
        }
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            // Close menu if click is outside both menu and menu icon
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

        // Add event listener when menu is opened
        if (menuOpened) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        // Cleanup event listener
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [menuOpened]);

    return (
        <section className="h-wrapper">
            <div className="flexCenter paddings innerWidth h-container">
                <div className="h-logo">
                    <img src="/01.jpeg" alt="logo" />
                </div>

                <div 
                    className="flexCenter h-menu"
                    ref={menuRef}
                    style={getMenuStyles(menuOpened)}
                >
                    <a href="">
                        Residencies
                    </a>
                    <a href="">
                        Our Values
                    </a>
                    <a href="">
                        Contact Us
                    </a>
                    <a href="">
                        Get Started
                    </a>

                    <button className='button'>
                        <a href="">
                            Contact
                        </a>
                    </button>
                </div>


                <div 
                    className="menu-icon" 
                    ref={menuIconRef}
                    onClick={() => setMenuOpened((prev) => !prev)}
                >
                    <BiMenuAltRight size={30} />
                </div>
            </div>

        </section>
    )
}

export default Header