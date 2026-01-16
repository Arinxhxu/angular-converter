import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './assets/css/style.css'; // Global Client Styles

// Import Client Pages
import Home from './pages/client/Home';
import Shop from './pages/client/Shop';
import ProductDetails from './pages/client/ProductDetails';
import Cart from './pages/client/Cart';
import Login from './pages/client/Login';
import Register from './pages/client/Register';

// Import Admin Pages
import Dashboard from './pages/admin/Dashboard';
import AllProducts from './pages/admin/AllProducts';
// Import other admin pages...

function App() {
  return (
    <Router>
      <Routes>
        {/* Client Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/products" element={<AllProducts />} />
        {/* Add more admin routes here */}
      </Routes>
    </Router>
  );
}

export default App;