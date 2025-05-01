import React from 'react';
import './Orders.css';

function Orders({ orders }) {

  return (
      <div className="orders-container">
          
          <h2 className="orders-title">ORDERS</h2>
          
          {orders.map((order, index) => (
          
              <div className="order-card" key={index}>
                  
                  <img src={order.productImage} alt={order.productName} className="order-img" />
                  
                  <div className="order-info">
                      
                      <p className="order-name">{order.productName}</p>
                      
                      <p className="order-qty">QTY: {order.quantity}</p>
                      
                      <p className="order-total">ORDER TOTAL: ₱{order.productPrice * order.quantity}</p>
                      
                      <div className="order-status">
                          
                          <span className="status-label">CASH ON DELIVERY</span>
                          
                          <span className="status-pending">PENDING</span>
                          
                          <button className="cancel-btn">CANCEL</button>
                          
                      </div>
                      
                  </div>
                  
              </div>
              
          ))}
          
      </div>
      
  );
    
}

export default Orders;