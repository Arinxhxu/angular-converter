import React from 'react';
import { Link } from 'react-router-dom';

const AdminSidebar = () => {
    return (
        <div className="sidebar">
            <div className="brand">LUXE ADMIN</div>
            <div className="menu">
                <ul>
                    <li><Link to="/admin"><i className="fas fa-th-large"></i> Dashboard</Link></li>
                    <li><Link to="/admin/products"><i className="fas fa-box"></i> All Products</Link></li>
                    <li><Link to="/admin/add-product"><i className="fas fa-plus-circle"></i> Add Product</Link></li>
                    <li><Link to="/admin/orders"><i className="fas fa-shopping-cart"></i> Orders</Link></li>
                    <li><Link to="/"><i className="fas fa-sign-out-alt"></i> Logout</Link></li>
                </ul>
            </div>
        </div>
    );
};

export default AdminSidebar;