// File: frontend/src/components/Cart.jsx

import React from 'react';
import './Cart.css';
import CheckoutForm from './CheckoutForm'; 

function Cart({ cartItems, total, onRemoveFromCart, onCheckout }) {
  
  const isDisabled = cartItems.length === 0;

  return (
    <aside className="cart-container">
      <h2>My Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="item-info">
                  <strong>{item.name}</strong>
                  <span>
                    {item.qty} x ${item.price.toFixed(2)}
                  </span>
                </div>
                <div className="item-actions">
                  <strong>${(item.qty * item.price).toFixed(2)}</strong>
                  <button
                    onClick={() => onRemoveFromCart(item.id)}
                    className="remove-btn"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <h3>Total:</h3>
            <h3>${total.toFixed(2)}</h3>
          </div>
        </>
      )}


      <CheckoutForm onCheckout={onCheckout} isDisabled={isDisabled} />
      
    </aside>
  );
}

export default Cart;