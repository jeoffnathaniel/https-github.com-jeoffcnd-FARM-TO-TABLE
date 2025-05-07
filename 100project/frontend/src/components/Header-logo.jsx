import React from 'react';
import logo from '../assets/LOGO PLACEHOLDER.png';
import './Header-logo.css';

const HeaderLogo = () => {

    return (
        <header>
            <div className="logo">
                <img src={logo} alt="logo" className="logo-image" />
            </div>    
        </header>
    );
};

export default HeaderLogo;