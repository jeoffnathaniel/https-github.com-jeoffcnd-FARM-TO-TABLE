import React from 'react';
import { Link } from 'react-router-dom';
import '../css/SideNav.css'; 

const SideNav = () => {
    return (
        <div className="sidenav">
            <ul>
                <li>
                    <Link to="/dashboard">Dashboard</Link>
                </li>
            <h2 className="sidenav-title">Orders</h2>
                <li>
                    <Link to="/view-orders">View and confirm orders</Link>
                </li>
            
            <h2 className="sidenav-title">Products</h2>
                <li>
                    <Link to="/view-products">View all products</Link>
                </li>
                <li>
                    <Link to="/add-product">Add new product</Link>
                </li>
            
            <h2 className="sidenav-title">Data</h2>
                <li>
                    <Link to="/sales">Sales report</Link>
                </li>
            <h2 className="sidenav-title">Users</h2>
                <li>
                    <Link to="/users">Manage registered users</Link>
                </li>
            </ul>
        </div>
    );
};

export default SideNav;
