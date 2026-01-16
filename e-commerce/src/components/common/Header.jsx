import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <div className="logo">LUXE.</div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="#">About</Link></li>
          <li><Link to="#">Contact</Link></li>
        </ul>
      </nav>
      <div className="header-right">
        <div className="icons">
          <i className="fas fa-search"></i>
          <Link to="/cart" style={{ color: 'inherit' }}><i className="fas fa-shopping-cart"></i></Link>
        </div>
        <div className="auth-buttons">
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/register" className="register-btn">Register</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;