import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../css/Sales.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import userIcon from '../../assets/Users.png';
import SideNav from '../../components/SideNav';
import { DataGrid, gridClasses } from '@mui/x-data-grid';
import { Box } from '@mui/material';

const Sales = () => {
    const [period, setSelectedPeriod] = useState('All-time');
    const [totalSales, setTotalSales] = useState('All-time');
    const [topProduct, setTopProduct] = useState('All-time');
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [rows, setRows] = useState([]);
    const columns = [
        ...(period !== 'All-time' ? [{ field: 'period', headerName: `${period}`, width: 240 }] : []),
        { field: 'productName', headerName: 'Product Name', width: 200, rowSpanValueGetter: () => null, },
        { field: 'quantity', headerName: 'Quantity Sold', width: 180, rowSpanValueGetter: () => null, },
        { field: 'income', headerName: 'Income Generated', width: 180, rowSpanValueGetter: () => null, 
            valueFormatter: (value) => {
            return `P${value}`;
          },},

      ];
    const fetchSales = async (period) => {
        try {
            let response;
            if(period == 'Week') {
                response = await axios.get('api/orders/sales/report/period?period=weekly');
            } else if (period == 'Month') {
                response = await axios.get('api/orders/sales/report/period?period=monthly');
            } else if (period == 'Year') {
                response = await axios.get('api/orders/sales/report/period?period=yearly');
            } else {
                response = await axios.get('api/orders/sales/report');
            }
            console.log('Fetched sales:', response.data.items);
            setSales(response.data.items);
            setError(null);
            
        } catch (error) {
            setError('Failed to fetch sales');
        } finally {
            setLoading(false);
        }
    };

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
    }, [totalSales]); 

    useEffect(() => {
        const fetchTopProduct = async () => {
            try {
                const response = await axios.get('api/orders/sales/top-product');
                console.log('Fetched top product:', response.data.topproduct);
                setTopProduct(response.data.topproduct);
                setError(null);
            } catch (error) {
                setError('Failed to fetch top product');
            } 
        };
        fetchTopProduct();
    }, [totalSales]); 

    useEffect(() => {
        fetchSales(period); 
    }, [period]); 

    useEffect(() => {
        setRows(sales); 
    }, [sales]);


    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="sales-page">
            <Header />
            <div className="main-content">

                <SideNav/>
                <div className="sales-bg">
                    <div className="sales-container">
                        <div className="sales-header"> 
                            <select className='dropdown'
                                value={period} 
                                onChange={(e) => setSelectedPeriod(e.target.value)}
                            >
                                <option value="All-time">All-Time</option>
                                <option value="Year">Yearly</option>
                                <option value="Month">Monthly</option>
                                <option value="Week">Weekly</option>
                            </select>
                            <h1>SALES REPORT</h1>
                        </div>
                        <div className="top-total">
                            <p> 
                                <img src={userIcon} className="user-icon" alt="user" />
                                TOTAL SALES <br/> {totalSales}
                            </p>
                            <p> 
                                <img src={userIcon} className="user-icon" alt="user" />
                                BEST-SELLING PRODUCT <br/> {topProduct}
                            </p>
                        </div>
                        <Box sx={{ overflow: "auto" }}>

                            <Box className="sales-table" >
                                <DataGrid 
                                    rows={rows}
                                    getRowId={(row) => `${row.period}-${row.productName}`}
                                    columns={columns}
                                    getRowHeight={() => 'auto'}
                                    rowSpanning={true}
                                    sx={{
                                    [`& .${gridClasses.cell}`]: {
                                        py: 1,
                                    },
                                    }} 
                                    />
                            </Box>
                        </Box>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Sales;