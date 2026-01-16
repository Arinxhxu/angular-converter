import React from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import '../../assets/css/admin-style.css';

const AddProduct = () => {
    return (
        <div style={{display: 'flex'}}>
            <AdminSidebar />
            <div className="main-content">
                <div className="header">
                    <h2>Add New Product</h2>
                </div>

                <div className="form-container">
                    <form>
                        <div className="form-group">
                            <label>Product Name</label>
                            <input type="text" placeholder="Enter product name" />
                        </div>

                        <div className="form-group">
                            <label>Price ($)</label>
                            <input type="number" placeholder="Enter price" />
                        </div>

                        <div className="form-group">
                            <label>Category</label>
                            <select style={{width: '100%', padding: '12px', border: '1px solid #e1e1e1', borderRadius: '6px', outline: 'none'}}>
                                <option>Men's Fashion</option>
                                <option>Women's Fashion</option>
                                <option>Accessories</option>
                                <option>Footwear</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Upload Image</label>
                            <input type="file" style={{padding: '10px', background: '#fff'}} />
                        </div>

                        <div className="form-group">
                            <label>Product Description</label>
                            <textarea rows="5" placeholder="Enter product details..." style={{width: '100%', padding: '12px', border: '1px solid #e1e1e1', borderRadius: '6px', outline: 'none'}}></textarea>
                        </div>

                        <button type="submit" className="btn">Publish Product</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddProduct;