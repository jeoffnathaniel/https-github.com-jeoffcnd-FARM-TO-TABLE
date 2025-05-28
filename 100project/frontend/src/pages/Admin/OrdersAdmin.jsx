import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../css/OrdersAdmin.css';
import HeaderAdmin from '../../components/HeaderAdmin';
import Footer from '../../components/Footer';
import totalOrdersIcon from '../../assets/total-orders.png';
import completedIcon from '../../assets/completed.png';
import canceledIcon from '../../assets/cancelled.png';
import pendingIcon from '../../assets/pending.png';
import SideNav from '../../components/SideNav';
import { DataGrid, gridClasses } from '@mui/x-data-grid';
import { Box } from '@mui/material';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';

const OrdersAdmin = () => {

    const [orders, setOrders] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pendingCount, setPendingCount] = useState(0);
    const [completedCount, setCompletedCount] = useState(0);
    const [canceledCount, setCanceledCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [rows, setRows] = useState([]);

    const columns = [
        { field: 'transactionId', headerName: 'Transaction ID', width: 150 },
        {
            field: 'dateOrdered',
            headerName: 'Date Ordered',
            width: 130,
            valueFormatter: (value) => {
                console.log("dateOrdered raw value:", value);
                if (!value) {
                    return '';
                }

                try {
                    const date = new Date(value);
                    if (isNaN(date.getTime())) {
                        console.warn('Invalid date string encountered for dateOrdered:', value);
                        return '';
                    }
                    return date.toLocaleDateString();
                } catch (e) {
                    console.error('Error formatting dateOrdered:', value, e);
                    return '';
                }
            },
            sortable: true,
        },
        {
            field: 'userDetails',
            headerName: 'User Details',
            width: 200,
            renderCell: (params) => {
                const userDetails = params.row.userDetails;

                if (!userDetails) {
                    return (
                        <div>
                            Account Deleted
                        </div>
                    );
                } else {
                    const firstName = userDetails.firstName || '';
                    const middleName = userDetails.middleName ? `${userDetails.middleName} ` : '';
                    const lastName = userDetails.lastName || '';
                    const email = userDetails.email || '';

                    return (
                        <div>
                            <div>{`${firstName} ${middleName}${lastName}`}</div>
                            <div>{email}</div>
                        </div>
                    );
                }
            },
        },
        {
            field: 'items', headerName: 'Items', width: 200,
            renderCell: (params) => (
                <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
                    {params.value}
                </div>
            )
        },
        {
            field: 'totalAmount', headerName: 'Total Amount', width: 140, valueFormatter: (value) => {
                return `P${parseFloat(value).toFixed(2)}`;
            }
        },
        { field: 'orderStatus', headerName: 'Status', width: 120 },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 100,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
                <button
                    className="action-button"
                    disabled={params.row.orderStatus !== 'Pending'}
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
                setOrders(Array.isArray(response.data) ? response.data : []);
                setError(null);

            } catch (error) {
                setError('Failed to fetch orders');
                setOrders([]);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    useEffect(() => {
        if (!Array.isArray(orders)) {
            setRows([]);
            return;
        }

        const formattedRows = orders.map(order => ({
            ...order,
            id: order.transactionId,
            orderStatus: order.items.some(i => !i.productDetails)
                ? 'Canceled'
                : order.orderStatus === 0
                    ? 'Pending'
                    : order.orderStatus === 1
                        ? 'Completed'
                        : 'Canceled',
            items: order.items.map(i => {
                if (!i.productDetails) {
                    return `${i.productName} (Product Deleted): ${i.quantity}`;
                }
                return `${i.productDetails.productName}: ${i.quantity}`;
            }).join("\n"),
        }));

        setRows(formattedRows);
    }, [orders]);

    useEffect(() => {
        const fetchOrderCount = async () => {
            try {
                const responseTotal = await axios.get('api/orders/count');
                console.log('Fetched total count:', responseTotal.data);
                setTotalCount(responseTotal.data);

                const responsePending = await axios.get('api/orders/count?status=0');
                console.log('Fetched pending count:', responsePending.data);
                setPendingCount(responsePending.data);

                const responseCompleted = await axios.get('api/orders/count?status=1');
                console.log('Fetched completed count:', responseCompleted.data);
                setCompletedCount(responseCompleted.data);

                const responseCanceled = await axios.get('api/orders/count?status=2');
                console.log('Fetched canceled count:', responseCanceled.data);
                setCanceledCount(responseCanceled.data);

            } catch (error) {
                console.error('Error fetching user count:', error);
            }
        };
        fetchOrderCount();
    }, []);

    const handleConfirm = async (transactionId) => {
        try {
            const confirmRes = await axios.put(`api/orders/confirm`, { transactionId });
            toast.success(confirmRes.data.message);

            const refreshedOrders = await axios.get('api/orders');
            setOrders(refreshedOrders.data);
            const responseTotal = await axios.get('api/orders/count');
            setTotalCount(responseTotal.data);

            const responsePending = await axios.get('api/orders/count?status=0');
            setPendingCount(responsePending.data);

            const responseCompleted = await axios.get('api/orders/count?status=1');
            setCompletedCount(responseCompleted.data);

            const responseCanceled = await axios.get('api/orders/count?status=2');
            setCanceledCount(responseCanceled.data);


        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to confirm order");
            console.error('Error confirming order:', error);
        }
    };


    const syncOrders = async () => {
        try {
            await axios.post('api/orders/cancel-missing');
            toast.success('Orders synced: canceled orders with missing products.');
            //refresh the orders and counts
            await fetchOrdersAndCounts();
        } catch (error) {
            toast.error('Failed to sync orders');
        }
    };

    const fetchOrdersAndCounts = async () => {
        setLoading(true);
        try {
            const response = await axios.get('api/orders');
            setOrders(response.data);
            setError(null);

            const responseTotal = await axios.get('api/orders/count');
            setTotalCount(responseTotal.data);

            const responsePending = await axios.get('api/orders/count?status=0');
            setPendingCount(responsePending.data);

            const responseCompleted = await axios.get('api/orders/count?status=1');
            setCompletedCount(responseCompleted.data);

            const responseCanceled = await axios.get('api/orders/count?status=2');
            setCanceledCount(responseCanceled.data);
        } catch (error) {
            setError('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const syncAndFetch = async () => {
            try {
                await axios.post('api/orders/cancel-missing');
            } catch (e) {
                //error
            }
            await fetchOrdersAndCounts();
        };
        syncAndFetch();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (

        <div className="admin-orders-page">
            <HeaderAdmin />
            <div className="main-content">

                <SideNav />
                <div className="admin-orders-bg">
                    <div className="admin-orders-container">
                        <div className="admin-orders-header">
                            <h1>Orders</h1>
                        </div>
                        <div className="count">
                            <p>
                                <img src={totalOrdersIcon} className="user-icon" alt="user" />
                                TOTAL: {totalCount}
                            </p>
                            <p>
                                <img src={pendingIcon} className="user-icon" alt="user" />
                                PENDING: {pendingCount}
                            </p>
                            <p>
                                <img src={completedIcon} className="user-icon" alt="user" />
                                COMPLETED: {completedCount}
                            </p>
                            <p>
                                <img src={canceledIcon} className="user-icon" alt="user" />
                                CANCELED: {canceledCount}
                            </p>
                        </div>
                        <Box sx={{ overflow: "auto" }}>
                            {rows.length === 0 ? (
                                <div className="no-orders-message">
                                    No orders available
                                </div>
                            ) : (
                                <Box className="admin-orders-table" >
                                    <DataGrid rows={rows}
                                        columns={columns}
                                        getRowHeight={() => 'auto'}
                                        sx={{
                                            [`& .${gridClasses.cell}`]: {
                                                py: 1,
                                            },
                                        }} />
                                </Box>
                            )}
                        </Box>
                    </div>
                </div>
            </div>
            <Footer />
            <ToastContainer position="bottom-center" autoClose={3000} />
        </div>
    );
};

export default OrdersAdmin;