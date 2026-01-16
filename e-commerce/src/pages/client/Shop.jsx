import React, { useState } from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';

const Shop = () => {
    const [searchTerm, setSearchTerm] = useState("");

    // Product Data Array (Taaki filter kar sakein)
    const products = [
        { id: 1, name: "Luxury Business Suit", price: "$599.00", img: "https://images.unsplash.com/photo-1620064881980-1023851173f3?q=80&w=688" },
        { id: 2, name: "Designer Tie", price: "$85.00", img: "https://images.unsplash.com/photo-1589756823695-278bc923f962?q=80&w=687" },
        { id: 3, name: "Italian Leather Shoes", price: "$245.00", img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500" },
        // Add more products...
    ];

    return (
        <>
        <Header />
        <section className="shop-container" style={{marginTop: '20px'}}>
            <div className="shop-sidebar">
                <div className="filter-group">
                    <h3>Search</h3>
                    <input 
                        type="text" 
                        placeholder="Search products..." 
                        style={{width: '100%', padding: '10px', border: '1px solid #ddd'}}
                        onChange={(e) => setSearchTerm(e.target.value)} 
                    />
                </div>
                {/* Other filters from shop.html */}
            </div>

            <div className="shop-content">
                <div className="product-grid">
                    {products
                        .filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
                        .map(product => (
                            <div className="product-card" key={product.id}>
                                <img src={product.img} className="product-image" alt={product.name} />
                                <div className="product-info">
                                    <h3>{product.name}</h3>
                                    <p className="price">{product.price}</p>
                                </div>
                            </div>
                    ))}
                </div>
            </div>
        </section>
        <Footer />
        </>
    );
};

export default Shop;