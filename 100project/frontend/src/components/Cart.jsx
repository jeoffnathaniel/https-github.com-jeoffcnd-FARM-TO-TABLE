import React from 'react';
import './Cart.css';

function Cart({ cart, updateQuantity, decreaseQuantity }) {
  const totalPrice = cart.reduce(
    (total, item) => total + item.productPrice * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2 className="cart-title">CART</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item._id}>
          <img src={item.productImage} alt={item.productName} className="cart-img" />
          <div className="cart-info">
            <p className="cart-name">{item.productName.toUpperCase()}</p>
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
        <button className="checkout-btn">CHECKOUT ({cart.reduce((sum, item) => sum + item.quantity, 0)})</button>
      </div>
    </div>
  );
}

export default Cart;
