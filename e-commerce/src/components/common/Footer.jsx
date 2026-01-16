import React from 'react';

const Footer = () => {
  return (
    <footer>
        <div className="footer-grid">
            <div className="footer-col">
                <h4>About Us</h4>
                <p>We provide the best premium quality products for our customers.</p>
            </div>
            <div className="footer-col">
                <h4>Help</h4>
                <ul>
                    <li>Shipping Info</li>
                    <li>Returns</li>
                    <li>Order Status</li>
                </ul>
            </div>
            <div className="footer-col">
                <h4>Follow Us</h4>
                <div className="social-links">
                    <i className="fab fa-instagram"></i>
                    <i className="fab fa-facebook"></i>
                    <i className="fab fa-twitter"></i>
                </div>
            </div>
        </div>
        <p className="copyright">© 2024 LUXE E-Commerce. All rights reserved.</p>
    </footer>
  );
};

export default Footer;