import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../css/Sales.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import userIcon from '../../assets/Users.png';
import SideNav from '../../components/SideNav';

const Sales = () => {
    
    return (
        <div className="sales-page">
            <Header />
            <div className="main-content">

                <SideNav/>
                <div className="sales-bg">
                    <div className="sales-container">
                        SALES REPORT
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Sales;