import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import Cart from '../components/Cart';
import Footer from '../components/Footer';
import Orders from '../components/Orders';
import axios from 'axios';

function Products() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [userEmail, setUserEmail] = useState('test@example.com'); // simulate auth dapat here

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/products');
        setProducts(res.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart(prev =>
      prev.some(item => item.productId === product.productId)
        ? prev.map(item =>
            item.productId === product.productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prev, { ...product, quantity: 1 }]
    );
  };

  const updateQuantity = (id) =>
    setCart(prev => prev.map(item => item.productId === id ? { ...item, quantity: item.quantity + 1 } : item));

  const decreaseQuantity = (id) =>
    setCart(prev =>
      prev.map(item => item.productId === id
        ? item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : null
        : item).filter(Boolean)
    );

  return (
    <div className="appContainer">
      <Header />
      <div className="main-content">
        <div className="product-list">
          {products.map((product) => (
            <ProductCard key={product.productId} {...product} addToCart={() => addToCart(product)} />
          ))}
        </div>
        <Cart
          cart={cart}
          updateQuantity={updateQuantity}
          decreaseQuantity={decreaseQuantity}
          setCart={setCart}
          user={{ email: userEmail }}
        />
      </div>
      <Orders userEmail={userEmail} />
      <Footer />
    </div>
  );
}

export default Products;
