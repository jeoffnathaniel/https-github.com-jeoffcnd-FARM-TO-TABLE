import React from "react";
import SideNav from "../../components/SideNav";
import HeaderAdmin from "../../components/HeaderAdmin";
import Footer from "../../components/Footer";
import "../../css/Dashboard.css"

const Dashboard = () => (
    <div className="dashboard-page">
        <HeaderAdmin />
        <div className="main-content">
            <SideNav />
            <div className="dashboard-bg">

            <div className="dashboard-container">
                <h1 className="dashboard-title"> Welcome, Admin!</h1>
            </div>
            </div>
        </div>
        <Footer />
    </div>
);

export default Dashboard;