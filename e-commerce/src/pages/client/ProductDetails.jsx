import React, { useState } from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';

const ProductDetails = () => {
  const [mainImg, setMainImg] = useState("https://images.pexels.com/photos/1342609/pexels-photo-1342609.jpeg?auto=compress&cs=tinysrgb&w=800");

  return (
    <>
      <Header />
      <section className="product-details-container">
        <div className="product-gallery">
            <div className="main-img-box">
                <img src={mainImg} id="MainImg" alt="Premium Suit" />
            </div>
            <div className="small-img-group">
                {/* Image Click Logic */}
                <div className="small-img-col" onClick={() => setMainImg("https://images.pexels.com/photos/1342609/pexels-photo-1342609.jpeg?auto=compress&cs=tinysrgb&w=800")}>
                    <img src="https://images.pexels.com/photos/1342609/pexels-photo-1342609.jpeg?auto=compress&cs=tinysrgb&w=200" className="small-img" alt="thumb1" />
                </div>
                <div className="small-img-col" onClick={() => setMainImg("https://images.pexels.com/photos/2897529/pexels-photo-2897529.jpeg?auto=compress&cs=tinysrgb&w=200")}>
                    <img src="https://images.pexels.com/photos/2897529/pexels-photo-2897529.jpeg?auto=compress&cs=tinysrgb&w=200" className="small-img" alt="thumb2" />
                </div>
                {/* Add more thumbnails here */}
            </div>
        </div>

        <div className="product-info-section">
            <div className="breadcrumb">Home / Men / Suits</div>
            <h1 className="product-title">Italian Luxury Business Suit</h1>
            <h2 className="product-price">$599.00 <span className="old-price">$750.00</span></h2>
            
            <div className="action-area">
                <button className="add-to-cart-btn">
                    <i className="fas fa-shopping-bag"></i> Add to Cart
                </button>
            </div>
            {/* Description content */}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default ProductDetails;