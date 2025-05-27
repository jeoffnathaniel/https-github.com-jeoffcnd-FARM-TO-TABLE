import React from 'react';
import './Cart.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Cart({ cart, updateQuantity, decreaseQuantity, onCheckout = () => {}, user, setCart }) {
  const navigate = useNavigate();

  const totalPrice = cart.reduce( // sa shopping cart okay naman ung total, pero sa mismong order hindi na
    (total, item) => total + item.productPrice * item.quantity,
    0
  );

  const handleViewOrders = () => {
    navigate('/orders');
  };
  

  const handleCheckout = async () => {
    console.log("Handle Checkout Triggered");

    if (cart.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }
  
    try {
      const items = cart.map((item) => ({
        productId: item.productId,
        productName: item.productName,
        productImage: item.productImage,
        productPrice: item.productPrice, 
        quantity: item.quantity,
      }));
  
      // since wala pang email na nailalagay, ito munang example 
      const email = user?.email || "guestreallll@example.com"; // fallback to guest email if user.email is not available
      console.log("Email used for the order:", email);  // checekr

      const response = await axios.post('http://localhost:3000/api/orders/addOrder', {
        items,
        totalAmount: totalPrice,
        email,
        orderStatus: 0,
      });
  
      if (response.status === 201 || response.status === 200) {
        toast.success("Order placed successfully!");
        setCart([]); // clear cart after placing the order
        onCheckout(items);  
        // console.log("Navigating to orderlistpage...");
        
        navigate('/orders');  // dapat napunta dito eh 
      }
    } catch (error) {
      console.error(error);
      toast.error("Checkout failed: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">CART</h2>

      <div className="cart-items-container">
        {cart.map((item) => (
          <div className="cart-item" key={item.productId}>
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
              <button onClick={() => decreaseQuantity(item.productId)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.productId)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-footer">
        <p className="total">TOTAL PRICE: ₱{totalPrice}</p>
        <button className="checkout-btn" onClick={handleCheckout}>
          CHECKOUT ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </button>

        <button className="view-orders-btn" onClick={handleViewOrders}>
          VIEW ORDERS
        </button>
      </div>
    </div>
  );
}

export default Cart;
