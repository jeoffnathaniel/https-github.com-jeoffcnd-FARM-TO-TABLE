import React from 'react';
import './Orders.css';

function Orders({ orders }) {
  return (
    <div className="orders-container">
      <h2 className="orders-title">ORDERS</h2>

      {orders.map((order, index) => (
        <div key={index}>
          <h3 className="transaction-title">Transaction #{order.transactionId}</h3>
          {order.items.map((item, itemIndex) => (
            <div className="order-card" key={itemIndex}>
              <img src={item.productImage} alt={item.productName} className="order-img" />

              <div className="order-info">
                <p className="order-name">{item.productName}</p>
                <p className="order-qty">QTY: {item.quantity}</p>
                <p className="order-total">
                  SUBTOTAL: ₱{item.productPrice * item.quantity}
                </p>

                <div className="order-status">
                  <span className="status-label">CASH ON DELIVERY</span>
                  <span className="status-pending">PENDING</span>
                  <button className="cancel-btn">CANCEL</button>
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
