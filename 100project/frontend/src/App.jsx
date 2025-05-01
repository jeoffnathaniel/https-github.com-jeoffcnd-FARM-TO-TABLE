import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import AddProduct from './pages/Admin/AddProduct';
import ProductCard from './components/ProductCard';
import axios from 'axios';


function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);


  // https://stackoverflow.com/questions/74156351/how-to-display-data-from-mongodb-in-react-using-axios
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
    setCart((prevCart) => [...prevCart, product]);
  };

  return (
    <div>
      <Header />
      <AddProduct />


      <Header />
      <div
        className="product-list"
        style={{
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
                addToCart={addToCart}
              />
            </div>
          ))
        ) : (
          <p style={{ marginTop: '40px', width: '100%' }}>
            Loading products...
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
