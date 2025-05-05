import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import Cart from '../components/Cart'; 
import Footer from '../components/Footer'; 
import Orders from '../components/Orders';
import { useNavigate } from 'react-router-dom';

function Products() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => { // for orders
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item._id === product._id);
      if (existing) {
        return prevCart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item._id === id) {
            if (item.quantity === 1) return null;
            return { ...item, quantity: item.quantity - 1 };
          }
          return item;
        })
        .filter((item) => item !== null)
    );
  };

  
  const onCheckout = async (checkedoutitems) => {
    try {
      const orderPayload = {
        items: checkedoutitems.map(item => ({
          productId: item.productId,  // Ensure you're using the correct productId
          quantity: item.quantity,
        })),
        totalAmount: checkedoutitems.reduce(
          (total, item) => total + item.productPrice * item.quantity,
          0
        ),
        orderStatus: 0, // pending
        email: 'user@example.com', // Example, use dynamic email
      };
  
      // Send order to the backend
      const response = await axios.post('http://localhost:3000/api/orders/addOrder', orderPayload);
      console.log('Order Response:', response.data);
      const order = response.data.order; // Capture the saved order from the response
  
      if (!order || !order.items) {
        throw new Error('Invalid order response. No items found.');
      }
  
      // Add full order details (including name, price, image) to orders state
      const newOrder = order.items.map((item) => ({
        ...item,
        productName: item.productName,
        productImage: item.productImage,
        productPrice: item.productPrice,
      }));
  
      setOrders((prevOrders) => {
        const updatedOrders = [...prevOrders, newOrder];
        localStorage.setItem('orders', JSON.stringify(updatedOrders));
        return updatedOrders;
      });
  
      // Clear the cart
      setCart([]);
  
      // Alert and navigate
      alert("Order placed successfully!");
      navigate('/view-orders');
    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Error placing order: " + error.message);
    }
  };

  
  
  return (
    <div className="appContainer">
      <Header />

      <div className="main-content">
        {/* Product list */}
        <div
          className="product-list"
          style={{
            flex: 2,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px',
            padding: '20px',
            justifyContent: 'flex-start',
          }}
        >
          {products.length > 0 ? (
            products.map((product, index) => (
              <div
                key={index}
                style={{
                  maxWidth: '300px',
                  minWidth: '250px',
                }}
              >
                <ProductCard
                  productName={product.productName}
                  productPrice={product.productPrice}
                  productImage={product.productImage}
                  productQuantity={product.productQuantity}
                  productType={product.productType}
                  addToCart={() => addToCart(product)}
                />
              </div>
            ))
          ) : (
            <p style={{ marginTop: '40px', width: '100%' }}>
              Loading products...
            </p>
          )}
        </div>

        <div style={{ flex: 1 }}>
          <Cart
            cart={cart}
            updateQuantity={updateQuantity}
            decreaseQuantity={decreaseQuantity}
            onCheckout={onCheckout}
          />
        </div>
      </div>

      {orders.length > 0 && <Orders orders={orders} />}

      <Footer />
    </div>
  );
}

export default Products;
