import React from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import '../../assets/css/admin-style.css';

const Orders = () => {
    return (
        <div style={{display: 'flex'}}>
            <AdminSidebar />
            <div className="main-content">
                <div className="header">
                    <h2>Manage Orders</h2>
                </div>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer Name</th>
                                <th>Date</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>#ORD-001</td>
                                <td>John Doe</td>
                                <td>Oct 24, 2024</td>
                                <td>$599</td>
                                <td><span className="status pending">Pending</span></td>
                                <td><button className="action-btn"><i className="fas fa-eye"></i></button></td>
                            </tr>
                            <tr>
                                <td>#ORD-002</td>
                                <td>Jane Smith</td>
                                <td>Oct 23, 2024</td>
                                <td>$85</td>
                                <td><span className="status shipped">Shipped</span></td>
                                <td><button className="action-btn"><i className="fas fa-eye"></i></button></td>
                            </tr>
                            <tr>
                                <td>#ORD-003</td>
                                <td>Robert Brown</td>
                                <td>Oct 22, 2024</td>
                                <td>$245</td>
                                <td><span className="status delivered">Delivered</span></td>
                                <td><button className="action-btn"><i className="fas fa-eye"></i></button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Orders;