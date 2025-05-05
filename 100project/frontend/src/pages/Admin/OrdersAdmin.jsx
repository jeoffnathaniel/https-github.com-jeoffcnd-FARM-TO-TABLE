import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../css/OrdersAdmin.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import userIcon from '../../assets/Users.png';
import SideNav from '../../components/SideNav';

const OrdersAdmin = () => {
    
    return (
        <div className="sales-page">
            <Header />
            <div className="main-content">

                <SideNav/>
                <div className="orders-bg">
                    <div className="sales-container">
                        ORDERS
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default OrdersAdmin;