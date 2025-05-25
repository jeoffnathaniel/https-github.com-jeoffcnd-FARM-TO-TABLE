import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/LOGO PLACEHOLDER.png';
import userImg from '../assets/User.png';
import './Header.css';
import { FiSearch } from 'react-icons/fi';
import { useNavigate } from "react-router-dom";



const Header = () => {
    const [showCartDropdown, setShowCartDropdown] = React.useState(false);
    const navigate = useNavigate();


    const handleLogout = () => {
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userType");
        navigate("/login");
        window.location.reload();
    };

    return (
        <header>
            <div className="logo">
                <a href="/welcome">
                <img src={logo} alt="logo" className="logo-image" />
                </a>
            </div>
            <div className="search-bar">
                <input type="text" placeholder="Search..." />
                <button className="search-btn">
                <FiSearch size={20} color="#BF3455" />                </button>
            </div>
            <nav>
                <a href="/welcome">HOME</a>
                <a href="/products">PRODUCTS</a>
                {/* <a href="/dashboard">ADMIN</a> */}
                <div
                    className="user-dropdown"
                    onMouseEnter={() => setShowCartDropdown(true)}
                    onMouseLeave={() => setShowCartDropdown(false)}
                >
                    <img
                        src={userImg}
                        alt="User"
                        className="user-icon"
                        title="User"
                        onClick={() => setShowCartDropdown((prev) => !prev)}
                        style={{ cursor: 'pointer' }}
                    />
                    {showCartDropdown && (
                        <div className="dropdown-content">
                            <a href="/cart">CART</a>
                            <a href="/orders">ORDERS</a>
                        </div>
                    )}
                </div>
                <button className="logout-btn" onClick={handleLogout} >Log out</button>
            </nav>
        </header>
    );
};

export default Header;