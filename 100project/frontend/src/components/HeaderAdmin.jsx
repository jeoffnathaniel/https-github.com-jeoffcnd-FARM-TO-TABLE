import React from 'react';
import logo from '../assets/LOGO PLACEHOLDER.png';
import './Header-logo.css';
import { useNavigate } from "react-router-dom";


const HeaderAdmin = () => {
    const navigate = useNavigate();
    return (
        <header>
            <div className="logo">
                <img src={logo} alt="logo" className="logo-image" />
                <div className="admin-title">
                    <h1>MERCHANT CENTER</h1>
                </div>
            </div>    
            <button className="logout-btn" onClick={() => navigate('/login')}>Log out</button>
        </header>
    );
};

export default HeaderAdmin;