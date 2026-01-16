import React from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { Link } from 'react-router-dom';
import '../../assets/css/admin-style.css'; 

const AllProducts = () => {
    return (
        <div style={{display: 'flex'}}>
            <AdminSidebar />
            <div className="main-content">
                <div className="header">
                    <h2>Product Inventory</h2>
                    <Link to="/admin/add-product" className="btn">Add New</Link>
                </div>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Product Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100" className="product-thumb" alt="Suit" style={{width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px'}} />
                                </td>
                                <td>Luxury Business Suit</td>
                                <td>Men</td>
                                <td>$599</td>
                                <td><span style={{color:'green', fontWeight:'600'}}>In Stock</span></td>
                                <td>
                                    <button className="action-btn"><i className="fas fa-edit"></i></button>
                                    <button className="action-btn"><i className="fas fa-trash"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100" className="product-thumb" alt="Tie" style={{width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px'}} />
                                </td>
                                <td>Designer Tie</td>
                                <td>Accessories</td>
                                <td>$85</td>
                                <td><span style={{color:'orange', fontWeight:'600'}}>Low Stock</span></td>
                                <td>
                                    <button className="action-btn"><i className="fas fa-edit"></i></button>
                                    <button className="action-btn"><i className="fas fa-trash"></i></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AllProducts;