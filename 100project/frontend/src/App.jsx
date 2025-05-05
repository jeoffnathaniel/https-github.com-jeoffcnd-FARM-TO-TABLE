import React, { useEffect, useState } from 'react';
import Products from './pages/Products';
import Welcome from './pages/Welcome';
import Dashboard from './pages/Admin/Dashboard';
import AddProduct from './pages/Admin/AddProduct';
import Register from './pages/Register';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import UserManagement from './pages/Admin/UserManagement';
import Sales from './pages/Admin/Sales';
import ProductsAdmin from './pages/Admin/ProductsAdmin';
import OrdersAdmin from './pages/Admin/OrdersAdmin';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/view-orders" element={<OrdersAdmin />} />
          <Route path="/products" element={<Products />} />
          <Route path="/view-products" element={<ProductsAdmin />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/users" element={<UserManagement />} />
        </Routes>
      </Router>

      {/* 
      <AddProduct/>
      <Dashboard/>
      <Products/> 
      
      */}
    <ToastContainer position="bottom-center" autoClose={3000} />
    </div> 
  );
}

export default App;
