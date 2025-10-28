// File: backend/server.js

import express from'express';
import cors from 'cors';


const app = express();
const PORT = process.env.PORT || 5001; 


app.use(cors()); 
app.use(express.json()); 

//  Mock Database 
const mockProducts = [
  { id: 1, name: 'Classic Vibe Tee', price: 25.99 },
  { id: 2, name: 'Sunset Hoodie', price: 49.99 },
  { id: 3, name: 'Retro Beats Headphones', price: 129.99 },
  { id: 4, name: 'Urban Explorer Backpack', price: 79.99 },
  { id: 5, name: 'Minimalist Watch', price: 149.99 },
  { id: 6, name: 'Eco-Friendly Water Bottle', price: 19.99 },
];


let cart = []; 

//API Routes 

/**
 * @route   GET /api/products
 * @desc    Get all available products
 */

app.get('/api/products', (req, res) => {
  console.log('GET /api/products hit');
  res.json(mockProducts);
});



/**
 * @route   GET /api/cart
 * @desc    Get all cart items and the total price
 */
app.get('/api/cart', (req, res) => {
  console.log('GET /api/cart hit');
  
  // Calculate the total price
  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  
  res.json({
    cartItems: cart,
    total: parseFloat(total.toFixed(2)) 
  });
});

/**
 * @route   POST /api/cart
 * @desc    Add an item to the cart {productId, qty}
 */
app.post('/api/cart', (req, res) => {
  const { productId, qty } = req.body;
  console.log(`POST /api/cart hit with: ${JSON.stringify(req.body)}`);

  // Find the product in our mock database
  const productToAdd = mockProducts.find(p => p.id === parseInt(productId));

  if (!productToAdd) {
    return res.status(404).json({ message: 'Product not found' });
  }

  // Check if the item is already in the cart
  const existingItemIndex = cart.findIndex(item => item.id === productToAdd.id);

  if (existingItemIndex > -1) {
    
    cart[existingItemIndex].qty = parseInt(qty);
    console.log('Updated item qty in cart:', cart[existingItemIndex]);
  } else {
    
    const cartItem = {
      id: productToAdd.id,
      name: productToAdd.name,
      price: productToAdd.price,
      qty: parseInt(qty)
    };
    cart.push(cartItem);
    console.log('Added new item to cart:', cartItem);
  }

 
  res.status(201).json(cart.find(item => item.id === productToAdd.id));
});

/**
 * @route   DELETE /api/cart/:id
 * @desc    Remove an item from the cart by its product ID
 */
app.delete('/api/cart/:id', (req, res) => {
  const productIdToRemove = parseInt(req.params.id);
  console.log(`DELETE /api/cart/:id hit for ID: ${productIdToRemove}`);

  // Filter the cart
  cart = cart.filter(item => item.id !== productIdToRemove);

  console.log('Cart after deletion:', cart);
  
  res.status(200).json({ message: 'Item removed successfully' });
});

/**
 * @route   POST /api/checkout
 * @desc    Mock checkout {cartItems} -> mock receipt
 */
app.post('/api/checkout', (req, res) => {
  const { cartItems } = req.body; 
  console.log('POST /api/checkout hit');

  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ message: 'Cannot checkout with an empty cart' });
  }

  // Calculate total from cart
  const total = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  //mock receipt
  const receipt = {
    receiptId: `VIBE-${Date.now()}`,
    timestamp: new Date().toISOString(),
    itemsPurchased: cartItems.map(item => `${item.name} (Qty: ${item.qty})`),
    total: parseFloat(total.toFixed(2))
  };


  cart = []; 
  console.log('Checkout successful, cart cleared.');

  res.status(200).json(receipt);
});




app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});