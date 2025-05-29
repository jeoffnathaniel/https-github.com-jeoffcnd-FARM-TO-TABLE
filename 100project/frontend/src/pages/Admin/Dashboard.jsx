import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../css/Dashboard.css';
import HeaderAdmin from '../../components/HeaderAdmin';
import Footer from '../../components/Footer';
import userIcon from '../../assets/Users.png';
import pendingIcon from '../../assets/pending.png';
import salesIcon from '../../assets/sales.png';
import SideNav from '../../components/SideNav';
import { ToastContainer } from 'react-toastify';
import { Line, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    TimeScale,
    ArcElement,
} from 'chart.js';
import zoomPlugin from 'chartjs-plugin-zoom';


ChartJS.register(ArcElement, Tooltip, Legend);

ChartJS.register(
    CategoryScale, LinearScale, PointElement, LineElement, Title,
    Tooltip, Legend, TimeScale, zoomPlugin
);

const options = {
    responsive: true,
    plugins: {
        legend: { display: true },
        zoom: {
            pan: {
                enabled: true,
                mode: 'x'
            },
            zoom: {
                wheel: {
                    enabled: true
                },
                pinch: {
                    enabled: true
                },
                mode: 'x'
            }
        }
    },
    scales: {
        x: {
            title: { display: true, text: 'Date' }
        },
        y: {
            title: { display: true, text: 'Total Sales' }
        }
    }
};

const Dashboard = () => {

    const [userCount, setUserCount] = useState(0);
    const [totalSales, setTotalSales] = useState(0);
    const [pendingCount, setPendingCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lineData, setLineData] = useState([]);
    const [pieData, setPieData] = useState([]);


    useEffect(() => {
        axios.get('api/orders/sales/report/period?period=daily')
            .then(res => {
                const labels = res.data.map(item => item._id);
                const totals = res.data.map(item => item.totalAmount);

                const chartData = {
                    labels: labels,
                    datasets: [
                        {
                            label: 'Total Sales',
                            data: totals,
                            borderColor: '#43590E',
                            backgroundColor: 'rgba(0, 0, 0, 0.195)',
                        }
                    ],
                };

                setLineData(chartData);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching sales data:', error);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        axios.get('api/orders/sales/report')
            .then(res => {
                const items = res.data.items;

                // Group by productName and sum income
                const incomeMap = {};
                items.forEach(item => {
                    const name = item.productName;
                    if (!incomeMap[name]) {
                        incomeMap[name] = 0;
                    }
                    incomeMap[name] += item.income;
                });

                // Convert to array and sort descending
                const sortedProducts = Object.entries(incomeMap)
                    .map(([productName, income]) => ({ productName, income }))
                    .sort((a, b) => b.income - a.income);

                // Take top 5, combine others
                const top5 = sortedProducts.slice(0, 5);
                const others = sortedProducts.slice(5);
                const othersIncome = others.reduce((sum, item) => sum + item.income, 0);

                const finalData = [...top5];
                if (others.length > 0) {
                    finalData.push({ productName: 'Others', income: othersIncome });
                }

                const labels = finalData.map(item => item.productName);
                const data = finalData.map(item => item.income);
                const colors = labels.map(() => `hsl(${Math.random() * 360}, 70%, 70%)`);

                const pieData = {
                    labels: labels,
                    datasets: [
                        {
                            label: 'Income by Product',
                            data: data,
                            backgroundColor: colors,
                            borderWidth: 1
                        }
                    ]
                };

                setPieData(pieData);
            })
            .catch(err => {
                console.error(err);
            });
    }, []);

    useEffect(() => {
        const fetchOrderCount = async () => {
            try {
                const responsePending = await axios.get('api/orders/count?status=0');
                console.log('Fetched pending count:', responsePending.data);
                setPendingCount(responsePending.data);

            } catch (error) {
                console.error('Error fetching user count:', error);
            }
        };
        fetchOrderCount();
    }, []);

    useEffect(() => {
        const fetchTotalSales = async () => {
            try {
                const response = await axios.get('api/orders/sales/report');
                console.log('Fetched total sales:', response.data.totalSales);
                setTotalSales(response.data.totalSales);
                setError(null);
            } catch (error) {
                setError('Failed to fetch total sales');
            }
        };
        fetchTotalSales();
    }, []);

    useEffect(() => {
        const fetchUserCount = async () => {
            try {
                const response = await axios.get('api/users/count');
                console.log('Fetched count:', response.data);
                setUserCount(response.data.userCount);
            } catch (error) {
                console.error('Error fetching user count:', error);
            }
        };
        fetchUserCount();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (

        <div className="admin-dashboard-page">
            <HeaderAdmin />
            <div className="main-content">

                <SideNav />
                <div className="admin-dashboard-bg">
                    <div className="admin-dashboard-container">
                        <div className="admin-dashboard-header">
                            <h1 className="admin-dashboard-title">Welcome, Merchant!</h1>
                        </div>
                        <div className='count-wrapper'>
                            <div className="count">
                                <p>
                                    <img src={pendingIcon} className="user-icon" alt="user" />
                                    PENDING: {pendingCount}
                                </p>
                            </div>
                            <div className="count">
                                <p>
                                    <img src={userIcon} className="user-icon" alt="user" />
                                    USERS: {userCount}
                                </p>
                            </div>
                            <div className="count">
                                <p>
                                    <img src={salesIcon} className="user-icon" alt="user" />
                                    SALES: {totalSales}
                                </p>
                            </div>
                        </div>

                        <div className='charts-wrapper'>
                            <div className='line-container'>
                                <Line data={lineData} options={options} />
                            </div>
                            <div className='pie-container'>
                                <Pie data={pieData} />
                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <Footer />
            <ToastContainer position="bottom-center" autoClose={3000} />
        </div>
    );
};

export default Dashboard;