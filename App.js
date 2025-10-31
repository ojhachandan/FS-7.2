// src/App.js
import React from 'react';
import ProductList from './ProductList';
import ShoppingCart from './ShoppingCart';
import './App.css'; // Assuming you have a default CSS file

function App() {
  return (
    <div className="App" style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center' }}>My Shop</h1>
      
      {/* Product List Section */}
      <ProductList />
      
      {/* Shopping Cart Section */}
      <ShoppingCart />
      
    </div>
  );
}

export default App;