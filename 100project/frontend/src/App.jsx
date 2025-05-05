import React, { useEffect, useState } from 'react';
import Products from './pages/Products';
import Welcome from './pages/Welcome';
import Dashboard from './pages/Admin/Dashboard';
import AddProduct from './pages/Admin/AddProduct';
import Register from './pages/Register';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import UserManagement from './pages/Admin/UserManagement';

function App() {
  return (
    <div>

      <Router>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/users" element={<UserManagement />} />
        </Routes>
      </Router>

      {/* 
      <AddProduct/>
      <Dashboard/>
      <Products/> 
      
      */}
    </div> 
  );
}

export default App;
