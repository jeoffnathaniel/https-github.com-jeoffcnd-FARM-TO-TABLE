import React, { useState } from 'react';
import Products from './pages/Products';
import Welcome from './pages/Welcome';
import Dashboard from './pages/Admin/Dashboard';
import AddProduct from './pages/Admin/AddProduct';
import Register from './pages/Register';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import UserManagement from './pages/Admin/UserManagement';
import Sales from './pages/Admin/Sales';
import ProductsAdmin from './pages/Admin/ProductsAdmin';
import OrdersAdmin from './pages/Admin/OrdersAdmin';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Orders from './components/Orders';

const PublicRoute = ({ userEmail, children }) => {
  return !userEmail ? children : <Navigate to="/" />;
};

const PrivateRoute = ({ userEmail, children }) => {
  return userEmail ? children : <Navigate to="/login" />;
};

const AdminRoute = ({ userEmail, children }) => {
  const userType = localStorage.getItem("userType");
  console.log("AdminRoute userType:", userType, "userEmail:", userEmail);
  return userEmail && (userType === "admin" || userType === "merchant")
    ? children
    : <Navigate to="/login" />;
};

function App() {
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem("userEmail") || "");
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={
            <PrivateRoute userEmail={userEmail}>
              <Welcome />
            </PrivateRoute>
          } />
          <Route path="/register" element={
            <PublicRoute userEmail={userEmail}>
              <Register setUserEmail={setUserEmail}/>
            </PublicRoute>
          } />
          <Route path="/login" element={
            <PublicRoute userEmail={userEmail}>
              <Login setUserEmail={setUserEmail} />
            </PublicRoute>
          } />
          <Route path="/view-orders" element={
            <AdminRoute userEmail={userEmail}>
              <OrdersAdmin />
            </AdminRoute>
          } />
          <Route path="/products" element={
            <PrivateRoute userEmail={userEmail}>
              <Products userEmail={userEmail} setUserEmail={setUserEmail} />
            </PrivateRoute>
          } />
          <Route path="/view-products" element={
            <AdminRoute userEmail={userEmail}>
              <ProductsAdmin />
            </AdminRoute>
          } />
          <Route path="/add-product" element={
            <AdminRoute userEmail={userEmail}>
              <AddProduct />
            </AdminRoute>
          } />
          <Route path="/sales" element={
            <AdminRoute userEmail={userEmail}>
              <Sales />
            </AdminRoute>
          } />
          <Route path="/users" element={
            <AdminRoute userEmail={userEmail}>
              <UserManagement />
            </AdminRoute>
          } />
          <Route path="/orders" element={
            <PrivateRoute userEmail={userEmail}>
              <Orders userEmail={userEmail} />
            </PrivateRoute>
          } />
          <Route path="/cart" element={
            <PrivateRoute userEmail={userEmail}>
              <Products userEmail={userEmail} setUserEmail={setUserEmail} />
            </PrivateRoute>
          } />
          <Route path="/admin/dashboard" element={
            <AdminRoute userEmail={userEmail}>
              <Dashboard />
            </AdminRoute>
          } />
        </Routes>
      </Router>
      <ToastContainer position="bottom-center" autoClose={3000} />
    </div>
  );
}

export default App;
