import React, { useState } from 'react';
import Products from './pages/Products';
import Welcome from './pages/Welcome';
import AddProduct from './pages/Admin/AddProduct';
import Register from './pages/Register';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import UserManagement from './pages/Admin/UserManagement';
import Dashboard from './pages/Admin/Dashboard';
import Sales from './pages/Admin/Sales';
import ProductsAdmin from './pages/Admin/ProductsAdmin';
import OrdersAdmin from './pages/Admin/OrdersAdmin';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Orders from './components/Orders';
import Profile from './pages/Profile';

const PublicRoute = ({ userEmail, userType, children }) => {
  return !userEmail ? children :
    userType === "merchant"
      ? <Navigate to="/dashboard" />
      : <Navigate to="/welcome" />;
};

const CustomerRoute = ({ userEmail, userType, children }) => {
  console.log("CustomerRoute userType:", userType, "userEmail:", userEmail);
  if (userEmail && userType === "customer") {
    return children;
  } else {
    return <Navigate to="/" replace />;
  }
};

const AdminRoute = ({ userEmail, userType, children }) => {
  console.log("AdminRoute userType:", userType, "userEmail:", userEmail);
  if (userEmail && userType === "merchant") {
    return children;
  } else {
    return <Navigate to="/" replace />;
  }
};

function App() {
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem("userEmail") || "");
  const [userType, setUserType] = useState(() => localStorage.getItem("userType") || "");

  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={
            <PublicRoute userEmail={userEmail} userType={userType}>
              <Login setUserEmail={setUserEmail} setUserType={setUserType} />
            </PublicRoute>
          } />
          <Route path="/register" element={
            <PublicRoute userEmail={userEmail} userType={userType}>
              <Register setUserEmail={setUserEmail} setUserType={setUserType} />
            </PublicRoute>
          } />
          <Route path="/login" element={
            <PublicRoute userEmail={userEmail} userType={userType}>
              <Login setUserEmail={setUserEmail} setUserType={setUserType} />
            </PublicRoute>
          } />
          <Route path="/welcome" element={
            <CustomerRoute userEmail={userEmail} userType={userType}>
              <Welcome userEmail={userEmail} />
            </CustomerRoute>
          } />
          <Route path="/products" element={
            <CustomerRoute userEmail={userEmail} userType={userType}>
              <Products userEmail={userEmail} />
            </CustomerRoute>
          } />
          <Route path="/view-products" element={
            <AdminRoute userEmail={userEmail} userType={userType}>
              <ProductsAdmin />
            </AdminRoute>
          } />
          <Route path="/add-product" element={
            <AdminRoute userEmail={userEmail} userType={userType}>
              <AddProduct />
            </AdminRoute>
          } />
          <Route path="/sales" element={
            <AdminRoute userEmail={userEmail} userType={userType}>
              <Sales />
            </AdminRoute>
          } />
          <Route path="/users" element={
            <AdminRoute userEmail={userEmail} userType={userType}>
              <UserManagement />
            </AdminRoute>
          } />
          <Route path="/orders" element={
            <CustomerRoute userEmail={userEmail} userType={userType}>
              <Orders userEmail={userEmail} />
            </CustomerRoute>
          } />
          <Route path="/cart" element={
            <CustomerRoute userEmail={userEmail} userType={userType}>
              <Products userEmail={userEmail} />
            </CustomerRoute>
          } />
          <Route path="/view-orders" element={
            <AdminRoute userEmail={userEmail} userType={userType}>
              <OrdersAdmin />
            </AdminRoute>
          } />
          <Route path="/dashboard" element={
            <AdminRoute userEmail={userEmail} userType={userType}>
              <Dashboard />
            </AdminRoute>
          } />
          <Route path="/profile" element={
            <CustomerRoute userEmail={userEmail} userType={userType}>
              <Profile />
            </CustomerRoute>
          } />
        </Routes>
      </Router>
      <ToastContainer position="bottom-center" autoClose={3000} />
    </div>
  );
}

export default App;
