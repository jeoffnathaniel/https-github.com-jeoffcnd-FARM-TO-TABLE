import React from 'react';
import './Footer.css';
import logo from '../assets/LOGO PLACEHOLDER.png';

const Footer = () => {
    return (
        <footer>    
            <div className="footer-content">
                <div className='footer-logo'>
                    <img src={logo} alt="logo" className='footer-logo-image' />
                </div>
                <div className="contact-info-block">
                    <span className="contact-title">CONTACTS</span>
                    <span className="contact-info">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit<br />
                        (049) 536 2302 | 63-49-536-2302<br />
                        Loremlipsum@up.edu.ph
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
