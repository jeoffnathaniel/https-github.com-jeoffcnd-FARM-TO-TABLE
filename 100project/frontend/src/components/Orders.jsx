import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Orders.css';
import Header from './Header';
import Footer from './Footer';
import { useNavigate } from 'react-router-dom';


function Orders({ userEmail }) {
  const [orders, setOrders] = useState([]);
  const [canceledOrders, setCanceledOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');

  const navigate = useNavigate();

  useEffect(() => {
    if (!userEmail) return;

    const fetchOrders = async () => {
      try {
        const response = await axios.get(`/api/orders?email=${userEmail}`);
        const data = Array.isArray(response.data) ? response.data : [];

        setOrders(data);

        // automatically adjust ung mga ccancel mo
        const canceled = data
          .filter(order => order.orderStatus === 2)
          .map(order => order.transactionId);
        setCanceledOrders(canceled);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setOrders([]);
      }
    };

    fetchOrders();
  }, [userEmail]);

  const handleCancelOrder = async (transactionId) => {
    try {
      await axios.patch(`/api/orders/cancel/${transactionId}`);

      // update 
      setOrders(prevOrders =>
        prevOrders.map(order =>
          order.transactionId === transactionId
            ? { ...order, orderStatus: 2 } // if ito ung hinahanap mong transaction id, set it as 0 na
            : order // if no, edi hindi
        )
      );

      setCanceledOrders(prev => [...prev, transactionId]); // adjust 
      console.log(`Order with transaction ID ${transactionId} has been canceled.`); // for debug
    } catch (err) {
      console.error("Error canceling order:", err);
    }
  };

  // Filtered orders based on status
  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter(order => {
        if (statusFilter === 'pending') return order.orderStatus === 0;
        if (statusFilter === 'confirmed') return order.orderStatus === 1;
        if (statusFilter === 'canceled') return order.orderStatus === 2;
        return true;
      });

  if (orders.length === 0) {
    return (


      <div className="page-container">
        <div className="fixed-header">
        <Header />
      </div>

        
  
        <div className="content-when-no-order"
            style={{ paddingTop: '100px', paddingBottom: '80px', textAlign: 'center' }}>
          <h2 className="orders-title" style={{ marginTop: '90px', marginBottom: '70px' }}>ORDERS</h2>

          <p style={{ fontSize: '18px', }}>You haven't placed any orders yet.</p>

          <button className="view-orders-btn" onClick={() => navigate('/products')}>
            Browse Products
          </button>

        </div>
  
        <div className="fixed-footer">
          <Footer />
        </div>
      </div>
    );
  }
  
  


  return (
    // ayos ui
    // checked mongodb, okay na
    // added backbutton
    // added view orders in cart
    // okay na ung ascending desceing sort
    // okay na all products, poultry, crop
    
    <>
      <Header />
      <div className="orders-container">
        <h2>ORDERS</h2>
        <div className="order-filter-bar">
          <button className={statusFilter === 'all' ? 'filter-btn active' : 'filter-btn'} onClick={() => setStatusFilter('all')}>All</button>
          <button className={statusFilter === 'pending' ? 'filter-btn active' : 'filter-btn'} onClick={() => setStatusFilter('pending')}>Pending</button>
          <button className={statusFilter === 'confirmed' ? 'filter-btn active' : 'filter-btn'} onClick={() => setStatusFilter('confirmed')}>Confirmed</button>
          <button className={statusFilter === 'canceled' ? 'filter-btn active' : 'filter-btn'} onClick={() => setStatusFilter('canceled')}>Canceled</button>
        </div>
        {/* <button className="back-btn" onClick={() => navigate(-1)}>← Back</button> */}
        {filteredOrders.map((order) => (
          <div key={order.transactionId} className="transaction-card">
            <div className="transaction-header">
              <h3 className="transaction-title">Transaction #{order.transactionId}</h3>
              <div className="order-date-time">
                {order.dateOrdered && (
                  <span style={{ fontSize: '0.95rem', color: '#555' }}>
                    Ordered on: {new Date(order.dateOrdered).toLocaleDateString()} {order.time}
                  </span>
                )}
              </div>
              <div className="order-status transaction-status">
                <span className="status-label">CASH ON DELIVERY</span>
                <span className={
                  order.orderStatus === 0
                    ? "status-pending"
                    : order.orderStatus === 1
                    ? "status-confirmed"
                    : "status-canceled"
                }>
                  {order.orderStatus === 0
                    ? "PENDING"
                    : order.orderStatus === 1
                    ? "CONFIRMED"
                    : "CANCELED"}
                </span>
                {order.orderStatus === 0 && (
                  <button
                    className="cancel-btn"
                    onClick={() => handleCancelOrder(order.transactionId)}
                    disabled={canceledOrders.includes(order.transactionId)}
                  >
                    {canceledOrders.includes(order.transactionId) ? "CANCELED" : "CANCEL"}
                  </button>
                )}
              </div>
              <h3 className="transaction-total">TOTAL: ₱{Number(order.totalAmount).toFixed(2)}</h3>
            </div>
            <div className="transaction-items">
              {order.items.map((item, i) => (
                <div className="order-card" key={i}>
                  <img 
                    src={item.productDetails ? item.productDetails.productImage : item.productImage} 
                    alt={item.productName} 
                    className="order-img" 
                  />
                  <div className="order-info">
                    <p className="order-name">{item.productName}</p>
                    <p className="order-qty">QTY: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
  
  
}

export default Orders;
