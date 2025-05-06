import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Orders.css';

function Orders({ userEmail }) {
  const [orders, setOrders] = useState([]);

  const [canceledOrders, setCanceledOrders] = useState([]);

  useEffect(() => {
    if (!userEmail) return;

    const fetchOrders = async () => {
      try {
        // hard coded palang ung email na kinukuha, naglagay nalang muna me temporary kasi hindi ako makapagregister doon huhu IDKK WHY
        const response = await axios.get(`/api/orders?email=${userEmail}`); // sample email lang to
        setOrders(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setOrders([]);
      }
    };

    fetchOrders();
  }, [userEmail]);

  const handleCancelOrder = (transactionId) => {
    
    // hindi pa okayyyyyyy, hindi pa nababago ung status 
    // kailangan pa ng mismong pag update ng status sa mongodb
    // but every checkout nag uupdate na
    setCanceledOrders((prevCanceledOrders) => [...prevCanceledOrders, transactionId]);

    console.log(`Order with transaction ID ${transactionId} has been canceled.`);
  };

  if (orders.length === 0) return <p>No orders found.</p>;

  return (
    <div className="orders-container">
      <h2>ORDERS</h2>
      {orders.map((order) => (
        <div key={order.transactionId}>
          <h3 className="transaction-title">Transaction #{order.transactionId}</h3>
          {order.items.map((item, i) => (
            <div className="order-card" key={i}>
              <img src={item.productImage} alt={item.productName} className="order-img" />
              <div className="order-info">
                <p className="order-name">{item.productName}</p>
                <p className="order-qty">QTY: {item.quantity}</p>
                <p className="order-total">SUBTOTAL: ₱{item.productPrice * item.quantity}</p>
                {/* dapat ba dito item or order */}
                {/* pero tama naman na item dapat  */}
                {/* or ewan hehe */}
                <div className="order-status">
                  <span className="status-label">CASH ON DELIVERY</span>
                  <span className="status-pending">{order.orderStatus === 0 ? "PENDING" : "CONFIRMED"}</span>
                  <button
                    className="cancel-btn"
                    onClick={() => handleCancelOrder(order.transactionId)}
                    disabled={canceledOrders.includes(order.transactionId)} // disable  na if canceled
                  >
                    {canceledOrders.includes(order.transactionId) ? "CANCELED" : "CANCEL"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Orders;
