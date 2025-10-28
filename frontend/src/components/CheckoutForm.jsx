// File: frontend/src/components/CheckoutForm.jsx

import React, { useState } from 'react';
import './CheckoutForm.css'; // We'll create this next

// Receives props from the Cart component
function CheckoutForm({ onCheckout, isDisabled }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission (page reload)
    if (!name || !email) {
      alert('Please fill in both name and email.');
      return;
    }
    // Call the onCheckout function passed from App.jsx
    onCheckout({ name, email });
    // Clear the form
    setName('');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <h4>Checkout</h4>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <button type="submit" className="checkout-btn" disabled={isDisabled}>
        {isDisabled ? 'Cart is Empty' : 'Submit Order'}
      </button>
    </form>
  );
}

export default CheckoutForm;