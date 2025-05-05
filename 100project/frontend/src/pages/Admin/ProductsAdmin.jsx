import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../css/ProductsAdmin.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import userIcon from '../../assets/Users.png';
import SideNav from '../../components/SideNav';

const ProductsAdmin = () => {
    
    return (
        <div className="products-page">
            <Header />
            <div className="main-content">

                <SideNav/>
                <div className="products-bg">
                    <div className="products-container">
                        VIEW ALL PRODUCTS
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default ProductsAdmin;