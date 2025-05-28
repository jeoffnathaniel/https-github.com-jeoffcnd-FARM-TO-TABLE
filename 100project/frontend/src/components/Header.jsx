import React, { useEffect, useState } from 'react';
import logo from '../assets/LOGO PLACEHOLDER.png';
import userImg from '../assets/User.png';
import './Header.css';
import { FiSearch, FiUser, FiLogOut, FiShoppingBag } from 'react-icons/fi';
import { useNavigate, useLocation } from "react-router-dom";
import axios from 'axios';

const Header = ({ searchQuery, onSearchChange }) => {
    const [showCartDropdown, setShowCartDropdown] = React.useState(false);
    const [profilePic, setProfilePic] = useState('');
    const [username, setUsername] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Fetch profile pic and username/email if logged in
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;
                const res = await axios.get('/api/users/me', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setProfilePic(res.data.profilePic || '');
                setUsername(res.data.firstName || res.data.email || '');
            } catch (err) {
                setProfilePic('');
                setUsername('');
            }
        };
        fetchProfile();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userType");
        localStorage.removeItem("token");
        navigate("/login");
        window.location.reload();
    };

    return (
        <header>
            <div className="logo">
                <a href="/welcome">
                <img src={logo} alt="logo" className="logo-image" />
                </a>
                {(location.pathname === '/orders' || location.pathname === '/welcome' || location.pathname === '/profile') && (
                <div className="admin-title" style={{marginLeft: '30px'}}>
                    <h2>FARM TO TABLE</h2>
                </div>
            )}
            </div>
            {(location.pathname === '/products' || location.pathname === '/cart') && (
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={e => onSearchChange(e.target.value)}
                    />
                    <button className="search-btn">
                        <FiSearch size={20} color="#BF3455" />
                    </button>
                </div>
            )}
            <nav>
                <a href="/welcome">HOME</a>
                <a href="/products">PRODUCTS</a>
                <div
                    className="user-dropdown"
                    onMouseEnter={() => setShowCartDropdown(true)}
                    onMouseLeave={() => setShowCartDropdown(false)}
                    style={{ display: 'flex', alignItems: 'center' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                        <img
                            src={profilePic ? profilePic : userImg}
                            alt="Profile"
                            className="user-profile-pic"
                            style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #eee', marginRight: 4 }}
                        />
                        <span style={{ color: '#fff', fontWeight: 600, fontSize: 20 }}>{username}</span>
                    </div>
                    {showCartDropdown && (
                        <div className="dropdown-content">
                            <a href="/orders"><FiShoppingBag style={{marginRight: 8, verticalAlign: 'middle'}}/>ORDERS</a>
                            <a href="/profile"><FiUser style={{marginRight: 8, verticalAlign: 'middle'}}/>PROFILE</a>
                            <a className="logout-btn" onClick={handleLogout}><FiLogOut style={{marginRight: 8, verticalAlign: 'middle'}}/>LOG OUT</a>
                        </div>
                    )}
                </div>
                {/* <button className="logout-btn" onClick={handleLogout} >Log out</button> */}
            </nav>
        </header>
    );
};

export default Header;