import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../css/OrdersAdmin.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import userIcon from '../../assets/Users.png';
import SideNav from '../../components/SideNav';
import { DataGrid, gridClasses } from '@mui/x-data-grid';
import { Box } from '@mui/material';
import { toast } from 'react-toastify';

const OrdersAdmin = () => {
    
    const [orders, setOrders] = useState([]);
    const [orderCount, setOrderCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [rows, setRows] = useState([]);

    const columns = [
      { field: 'transactionId', headerName: 'Transaction ID', width: 200 },
      { field: 'items', headerName: 'Items', width: 300 },
      { field: 'totalAmount', headerName: 'Total Amount', width: 180 },
      { field: 'orderStatus', headerName: 'Status', width: 150 },
      {
        field: 'actions',
        headerName: 'Actions',
        width: 150,
        sortable: false,
        filterable: false,
        renderCell: (params) => (
          <button
            className="action-button"
            disabled = {params.row.orderStatus !== 'Pending'}
            onClick={() => handleConfirm(params.row.transactionId)}
          >
            Confirm
          </button>
        ),
      },
    ];
    
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                const response = await axios.get('api/orders');
                console.log('Fetched orders:', response.data);
                setOrders(response.data);
                setError(null);
                
            } catch (error) {
                setError('Failed to fetch orders');
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []); 

    useEffect(() => {
        const formattedRows = orders.map(order => ({
            ...order,  
            id: order.transactionId, 
            orderStatus: order.orderStatus === 0 
                ? 'Pending' 
                : order.orderStatus === 1
                ? 'Completed'
                : 'Canceled',
                items: order.items.map(i => 
                    `${i.productDetails?.productName || 'Unknown Product'}: ${i.quantity}`
                ).join(', '),

        }));
    
        setRows(formattedRows);
    }, [orders]);

    useEffect(() => {
        const fetchOrderCount = async () => {
            try {
                const response = await axios.get('api/users/count');
                console.log('Fetched count:', response.data);
                setOrderCount(response.data.userCount);
            } catch (error) {
                console.error('Error fetching user count:', error);
            }
        };
        fetchOrderCount();
    }, []); 

    const handleConfirm = async (transactionId) => {
        try {
          const confirmRes = await axios.put(`api/orders/confirm`, { transactionId });
          toast.success(confirmRes.data.message); // Show confirm message
      
          const refreshedOrders = await axios.get('api/orders');
          setOrders(refreshedOrders.data);
        } catch (error) {
          toast.error(error.response?.data?.message || "Failed to confirm order");
          console.error('Error confirming order:', error);
        }
      };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        
        <div className="orders-page">
            <Header />
            <div className="main-content">

                <SideNav/>
                <div className="orders-bg">
                    <div className="orders-container">
                        <div className="orders-header"> 
                            <h1>Orders</h1>
                        </div>
                        <div className="count">
                            <p> 
                                <img src={userIcon} className="user-icon" alt="user" />
                                PENDING <br/> x
                            </p>
                        </div>
                        <Box sx={{ overflow: "auto" }}>

                            <Box className="orders-table" >
                                <DataGrid rows={rows}
        columns={columns}
        getRowHeight={() => 'auto'}
        sx={{
          [`& .${gridClasses.cell}`]: {
            py: 1,
          },
        }} />
                            </Box>
                        </Box>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default OrdersAdmin;