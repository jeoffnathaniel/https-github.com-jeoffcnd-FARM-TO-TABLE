import React from 'react';
import logo from '../assets/LOGO PLACEHOLDER.png';
import './Header-logo.css';
import { useNavigate } from "react-router-dom";


const HeaderAdmin = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userType");
        navigate("/login");
        window.location.reload(); //brute force reload
    };


    return (
        <header>
            <div className="logo">
                <img src={logo} alt="logo" className="logo-image" />
                <div className="admin-title">
                    <h1>MERCHANT CENTER</h1>
                </div>
            </div>
            <button className="logout-btn" onClick={handleLogout} >Log out</button>
        </header>
    );
};

export default HeaderAdmin;