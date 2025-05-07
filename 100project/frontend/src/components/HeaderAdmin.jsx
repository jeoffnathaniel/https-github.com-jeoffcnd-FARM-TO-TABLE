import React from 'react';
import logo from '../assets/LOGO PLACEHOLDER.png';
import './Header-logo.css';

const HeaderAdmin = () => {

    return (
        <header>
            <div className="logo">
                <img src={logo} alt="logo" className="logo-image" />
                <div className="admin-title">
                    <h1>MERCHANT CENTER</h1>
                </div>
            </div>    
            {/* <div className="admin-title">
                <h1>MERCHANT CENTER</h1>
            </div> */}
        </header>
    );
};

export default HeaderAdmin;