import React from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <Header />
      <section className="hero">
        <div className="hero-content">
          <h1>New Season Arrivals</h1>
          <p>Discover the latest fashion trends with our premium collection.</p>
          <button className="btn">Shop Now</button>
        </div>
      </section>

      <section className="container">
        <h2 className="section-title">Featured Collection</h2>
        <div className="product-grid">
           {/* Example Product Card 1 */}
           <div className="product-card">
                <img src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500" className="product-image" alt="Suit" />
                <div className="product-info">
                    <h3>Luxury Business Suit</h3>
                    <p className="price">$599.00</p>
                    <Link to="/product/1">
                        <button className="view-btn">View Details <i className="fas fa-arrow-right" style={{marginLeft: '8px'}}></i></button>
                    </Link>
                </div>
            </div>
            {/* Baaki product cards yahan copy-paste karein HTML se */}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;