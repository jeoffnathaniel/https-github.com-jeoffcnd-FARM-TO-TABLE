import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import AddProduct from './pages/Admin/AddProduct';
import ProductCard from './components/ProductCard';
import axios from 'axios';
import Cart from './components/Cart'; 
import Footer from './components/Footer'; 
import Orders from './components/Orders';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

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

  const onCheckout = (checkedoutitems) => {
    const newOrders = [...orders, ...checkedoutitems];
  
    setOrders(newOrders);
    setCart([]);
    alert("Okay na, Order Placed");
  };
  
  

  return (
    <div className="appContainer">
      <Header />
      <AddProduct />
      <Footer/>
      

      <Header></Header>
      <div className="main-content">
        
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
      <Footer />
      
      <Header />
      
      {orders.length > 0 && <Orders orders={orders} />}
      
      <Footer/>
    </div>
  );
}

export default App;
