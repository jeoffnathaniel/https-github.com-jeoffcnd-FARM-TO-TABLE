import React from 'react';
import './Cart.css';
import axios from 'axios';

function Cart({ cart, updateQuantity, decreaseQuantity, onCheckout }) {
  const totalPrice = cart.reduce(
    (total, item) => total + item.productPrice * item.quantity,
    0
  );

  const CheckOut = () => {
    if (cart.length > 0) {
      const checkedoutitems = cart.map((item) => ({
        productId: item._id,
        productName: item.productName,
        productImage: item.productImage,
        productPrice: item.productPrice,
        quantity: item.quantity,
      }));
  
      axios.post('http://localhost:3000/api/orders', {
        items: checkedoutitems,
        totalAmount: totalPrice,
        orderStatus: 0
      });
  
      onCheckout(checkedoutitems); 
    }
  };
  
  

  return (
    <div className="cart-container">
      <h2 className="cart-title">CART</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item._id}>
          <img
            src={item.productImage}
            alt={item.productName}
            className="cart-img"
          />
          <div className="cart-info">
            <p className="cart-name">{item.productName}</p>
            <p className="cart-price">₱{item.productPrice}</p>
          </div>
          <div className="cart-quantity">
            <button onClick={() => decreaseQuantity(item._id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item._id)}>+</button>
          </div>
        </div>
      ))}

      <div className="cart-footer">
        <p className="total">TOTAL PRICE: ₱{totalPrice}</p>
        <button className="checkout-btn" onClick={CheckOut}>
          CHECKOUT ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </button>
      </div>
    </div>
  );
}

export default Cart;
