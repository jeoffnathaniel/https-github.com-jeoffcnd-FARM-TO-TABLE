import React from 'react';
import logo from '../assets/LOGO PLACEHOLDER.png';
import './Header-logo.css';

const HeaderLogo = () => {

    return (
        <header>
            <div className="logo">
                <a href="/">
                <img src={logo} alt="logo" className="logo-image" />
                </a>
            </div>    
        </header>
    );
};

export default HeaderLogo;