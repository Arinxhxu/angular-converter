import React from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import '../../assets/css/admin-style.css'; // Importing Admin CSS specifically

const Dashboard = () => {
    return (
        <div style={{display: 'flex'}}>
            <AdminSidebar />
            <div className="main-content">
                <div className="header">
                    <h2>Dashboard Overview</h2>
                    <div className="user-profile">
                        <span>Admin User</span>
                        <div className="user-img"></div>
                    </div>
                </div>

                <div className="cards-grid">
                    <div className="card">
                        <div className="card-info">
                            <h3>$12,500</h3>
                            <p>Total Revenue</p>
                        </div>
                        <div className="card-icon"><i className="fas fa-wallet"></i></div>
                    </div>
                    {/* Add other cards */}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;