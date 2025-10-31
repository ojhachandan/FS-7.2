// src/ProductList.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './cartSlice';

function ProductList() {
  // Use useSelector to get the static list of products from the store
  const products = useSelector(state => state.cart.products);
  const dispatch = useDispatch();

  const handleAddToCart = (id) => {
    dispatch(addItem({ id }));
  };

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Products</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px', textAlign: 'center', width: '150px' }}>
            <p style={{ fontWeight: 'bold', margin: '5px 0' }}>{product.name}</p>
            <p style={{ margin: '5px 0' }}>${product.price}</p>
            <button onClick={() => handleAddToCart(product.id)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;