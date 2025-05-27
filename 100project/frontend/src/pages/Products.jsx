import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import Cart from '../components/Cart';
import Footer from '../components/Footer';
import axios from 'axios';
import { useLocation } from 'react-router-dom';


function Products({ userEmail}) {

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  // const [userEmail, setUserEmail] = useState('test@example.com'); // simulate auth here
  const [sortOption, setSortOption] = useState('productName'); // Default sorting by productName
  const [filterType, setFilterType] = useState('all'); // Default filter is 'all'
  const [sortOrder, setSortOrder] = useState('asc'); // Checker para malaman if ascending ba or descending
  const [currentPage, setCurrentPage] = useState(1); // Pagination state
  const productsPerPage = 8;
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();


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

  // Filter and Sort Logic
  const filteredProducts = products.filter((product) => {
    if (filterType === 'all') return true;
    // if all, return all
    // else check mo kung 1 or 2 (crop or poultry)
    return product.productType === (filterType === 'crop' ? 1 : 2);
  }).filter(product =>
    product.productName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // https://stackoverflow.com/questions/14493985/toggle-array-sort-in-javascript-ascending-to-descending-and-vice-versa
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare
  const sortedProducts = filteredProducts.sort((a, b) => {
    let compare = 0;
  
    if (sortOption === 'productName') {
      // if product name
      compare = a.productName.localeCompare(b.productName);
    } else if (sortOption === 'productPrice') {
      // if product price
      compare = a.productPrice - b.productPrice;
    } else if (sortOption === 'productQuantity') {
      // if product quantity
      compare = a.productQuantity - b.productQuantity;
    } else if (sortOption === 'productType') {
      // if product type
      compare = a.productType - b.productType;
    }
    
    // checker if ascending or descending, lagyan mo negative para bumaliktad
    if (sortOrder === 'asc') {
      return compare;
    } else {
      return -compare;
    }

  });
  
  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const paginatedProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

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

  // Reset to page 1 if filter or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filterType, sortOption, sortOrder]);

  return (
    <div className="appContainer">
      {location.pathname === '/products' ? (
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      ) : (
        <Header />
      )}

      {/* Filter and Sort Buttons */}
      <div className="filter-sort-container">
        <div className="filter-buttons">
          <button onClick={() => setFilterType('all')} className="filter-btn">All Products</button>
          <button onClick={() => setFilterType('crop')} className="filter-btn">Crop</button>
          <button onClick={() => setFilterType('poultry')} className="filter-btn">Poultry</button>
        </div>
        <div className="sort-select">
          <select onChange={(e) => setSortOption(e.target.value)} value={sortOption} className="sort-dropdown">
            <option value="productName">Sort by Name</option>
            <option value="productPrice">Sort by Price</option>
            <option value="productQuantity">Sort by Quantity</option>
            <option value="productType">Sort by Type</option>
          </select>
          <select onChange={(e) => setSortOrder(e.target.value)} value={sortOrder} className="sort-dropdown">
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      <div className="main-content">
        <div className="product-list">
          {paginatedProducts.map((product) => (
            <ProductCard key={product.productId} {...product} addToCart={() => addToCart(product)} />
          ))}
        </div>
        <Cart
          cart={cart}
          updateQuantity={updateQuantity}
          decreaseQuantity={decreaseQuantity}
          setCart={setCart}
          user={{ email: userEmail }}
          onCheckout={() => { }}
      
        />
      </div>
      {/* Pagination Controls */}
      <div className="pagination-controls" style={{ display: 'flex', justifyContent: 'center', margin: '20px 0'}}>
        <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} style={{marginRight: 8, color: 'white', backgroundColor: '#318e31',
           border: 'none', padding: '10px 20px', borderRadius: 5}}>
          Previous
        </button>
        <span style={{margin: '0 12px', padding: '10px 20px', borderRadius: 5}}>Page {currentPage} of {totalPages}</span>
        <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} style={{marginLeft: 8, color: 'white', backgroundColor: '#318e31',
           border: 'none', padding: '10px 20px', borderRadius: 5}}>
          Next
        </button>
      </div>
      <Footer />
    </div>
  );
}

export default Products;
