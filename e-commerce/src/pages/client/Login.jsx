import React from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { Link } from 'react-router-dom';

const Login = () => {
    return (
        <>
        <Header />
        <div className="account-page">
            <div className="form-container">
                <h2>Welcome Back</h2>
                <p>Enter your details to access your account.</p>
                
                <form>
                    <input type="email" placeholder="Email Address" required />
                    <input type="password" placeholder="Password" required />
                    <button type="submit" className="btn">Login</button>
                </form>

                <div className="form-link">
                    Don't have an account? <Link to="/register"><span>Sign Up</span></Link>
                </div>
            </div>
        </div>
        <Footer />
        </>
    );
};

export default Login;