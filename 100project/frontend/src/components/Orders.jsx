import React from 'react';
import './Orders.css';

function Orders({ orders = [] }) {  // Default value for orders is an empty array
  return (
    <div className="orders-container">
      <h2 className="orders-title">ORDERS</h2>

      {orders.length === 0 ? (
        <div>No orders yet.</div>
      ) : (
        orders.map((order, index) => (
          <div className="order-card" key={index}>
            <h3>Order ID: {order.transactionId}</h3>
            {order.items && order.items.length > 0 ? (  // Check if order.items is not undefined or empty
              order.items.map((item, i) => (
                <div key={i} className="order-item">
                  <img src={item.productImage} alt={item.productName} className="order-img" />
                  <div className="order-info">
                    <p>{item.productName}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Total: ₱{item.productPrice * item.quantity}</p>
                  </div>
                </div>
              ))
            ) : (
              <div>No items in this order.</div>
            )}
            <div className="order-total">
              <p>Total Amount: ₱{order.totalAmount}</p>
            </div>
            <div className="order-status">
              <span className="status-label">
                {order.orderStatus === 0 ? 'Pending' : order.orderStatus === 1 ? 'Completed' : 'Canceled'}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
