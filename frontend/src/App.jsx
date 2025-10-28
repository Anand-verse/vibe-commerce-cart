// File: frontend/src/App.jsx

import React, { useState, useEffect } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import ReceiptModal from './components/ReceiptModal'; 


const API_URL = 'http://localhost:5001/api';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [receipt, setReceipt] = useState(null); 
 

  const fetchCart = async () => {
    try {
      const response = await fetch(`${API_URL}/cart`);
      const data = await response.json();
      setCartItems(data.cartItems);
      setTotal(data.total);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const handleAddToCart = async (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);
    const newQty = existingItem ? existingItem.qty + 1 : 1;
    try {
      await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, qty: newQty }),
      });
      await fetchCart();
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const handleRemoveFromCart = async (productId) => {
    try {
      await fetch(`${API_URL}/cart/${productId}`, { method: 'DELETE' });
      await fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

 
  const handleCheckout = async (customerData) => {
    console.log('Checkout submitted for:', customerData.name);
    try {
      const response = await fetch(`${API_URL}/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        
        body: JSON.stringify({ cartItems: cartItems }),
      });

      if (!response.ok) {
        throw new Error('Checkout failed');
      }

      const receiptData = await response.json();
      setReceipt(receiptData); 
      await fetchCart(); 

    } catch (error) {
      console.error('Error during checkout:', error);
    }
  };

 
  const handleCloseModal = () => {
    setReceipt(null); 
  };

 
  useEffect(() => {
    fetchCart();
  }, []);

 
  return (
    <div className="App">
      <header className="App-header">
        <h1>Vibe Commerce</h1>
      </header>

      <div className="main-content">
        <main className="product-view">
          <ProductList onAddToCart={handleAddToCart} />
        </main>

        <Cart
          cartItems={cartItems}
          total={total}
          onRemoveFromCart={handleRemoveFromCart}
          onCheckout={handleCheckout} 
        />
      </div>


      <ReceiptModal receipt={receipt} onClose={handleCloseModal} />
    </div>
  );
}

export default App;