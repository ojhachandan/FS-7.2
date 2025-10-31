// src/ShoppingCart.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './cartSlice';

function ShoppingCart() {
  // Get all products and cart items from the Redux store
  const allProducts = useSelector(state => state.cart.products);
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(removeItem({ id }));
  };

  const handleQuantityChange = (id, newQuantity) => {
    const quantity = parseInt(newQuantity) || 0; // Ensure it's a number
    dispatch(updateQuantity({ id, quantity }));
  };

  // Combine cart item data with product details
  const detailedCart = cartItems.map(item => {
    const product = allProducts.find(p => p.id === item.id);
    return {
      ...item,
      name: product ? product.name : 'Unknown Product',
      price: product ? product.price : 0
    };
  });

  return (
    <div style={{ marginTop: '50px', borderTop: '1px solid #ddd', paddingTop: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Shopping Cart</h2>
      {detailedCart.length === 0 ? (
        <p style={{ textAlign: 'center' }}>Your cart is empty.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {detailedCart.map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '5px 0' }}>
              <span style={{ minWidth: '150px' }}>
                {item.name} (${item.price})
              </span>
              <input
                type="number"
                min="0"
                value={item.quantity}
                onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                style={{ width: '50px', textAlign: 'center' }}
              />
              <button onClick={() => handleRemove(item.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ShoppingCart;