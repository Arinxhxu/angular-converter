import React, { useState } from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import { Link } from 'react-router-dom';

const Cart = () => {
    // Example state for cart items
    const [cartItems, setCartItems] = useState([
        { id: 1, name: "Luxury Business Suit", price: 599, size: "M", color: "Navy", img: "https://images.unsplash.com/photo-1594938298603-c8148c47e356?w=200", qty: 1 },
        { id: 2, name: "Designer Tie", price: 85, material: "Silk", img: "https://images.unsplash.com/photo-1617137968427-85924c809a29?w=200", qty: 1 },
        { id: 3, name: "Casual Sneakers", price: 240, size: "10", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=200", qty: 2 }
    ]);

    const updateQty = (id, delta) => {
        setCartItems(cartItems.map(item => 
            item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
        ));
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const tax = 10;
    const total = subtotal + tax;

    return (
        <>
        <Header />
        <div className="cart-header-section">
            <h2>Your Shopping Bag</h2>
            <p>{cartItems.length} Items | Total: ${subtotal.toFixed(2)}</p>
        </div>

        <div className="cart-container">
            <div className="cart-items-list">
                {cartItems.map(item => (
                    <div className="cart-card" key={item.id}>
                        <div className="card-img">
                            <img src={item.img} alt={item.name} />
                        </div>
                        <div className="card-info">
                            <h3>{item.name}</h3>
                            <p className="meta">{item.size && `Size: ${item.size} | `}{item.color && `Color: ${item.color}`}{item.material && `Material: ${item.material}`}</p>
                            <h4 className="price">${item.price.toFixed(2)}</h4>
                        </div>
                        <div className="card-actions">
                            <div className="qty-box">
                                <button onClick={() => updateQty(item.id, -1)}>-</button>
                                <input type="text" value={item.qty} readOnly />
                                <button onClick={() => updateQty(item.id, 1)}>+</button>
                            </div>
                            <div className="delete-btn" onClick={() => removeItem(item.id)}>
                                <i className="fas fa-trash-alt"></i> Remove
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="cart-summary-wrapper">
                <div className="summary-card">
                    <h3>Order Summary</h3>
                    <div className="sum-row">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="sum-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="sum-row">
                        <span>Tax</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="divider"></div>
                    <div className="sum-row total">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button className="checkout-btn">PROCEED TO CHECKOUT</button>
                    <div className="secure-text">
                        <i className="fas fa-lock"></i> Secure Checkout
                    </div>
                </div>
            </div>
        </div>
        <Footer />
        </>
    );
};

export default Cart;