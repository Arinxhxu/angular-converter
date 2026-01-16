import React from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { Link } from 'react-router-dom';

const Register = () => {
    return (
        <>
        <Header />
        <div className="account-page">
            <div className="form-container">
                <h2>Create Account</h2>
                <p>Join the exclusive club today.</p>
                
                <form>
                    <input type="text" placeholder="Full Name" required />
                    <input type="email" placeholder="Email Address" required />
                    <input type="password" placeholder="Create Password" required />
                    <button type="submit" className="btn">Register</button>
                </form>

                <div className="form-link">
                    Already have an account? <Link to="/login"><span>Login</span></Link>
                </div>
            </div>
        </div>
        <Footer />
        </>
    );
};

export default Register;