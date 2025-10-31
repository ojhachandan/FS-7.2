// src/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    products: [
      { id: 1, name: 'Laptop', price: 1200 },
      { id: 2, name: 'Mouse', price: 25 },
      { id: 3, name: 'Keyboard', price: 45 },
    ],
    items: [], // [{ id: 1, quantity: 1 }, { id: 2, quantity: 1 }]
  },
  reducers: {
    // Action to add an item or increment its quantity
    addItem: (state, action) => {
      const { id } = action.payload; // payload is the product ID
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ id, quantity: 1 });
      }
    },
    // Action to remove an item completely from the cart
    removeItem: (state, action) => {
      const { id } = action.payload; // payload is the product ID
      state.items = state.items.filter(item => item.id !== id);
    },
    // Action to update the quantity of an item
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload; // payload includes ID and new quantity
      const itemToUpdate = state.items.find(item => item.id === id);

      if (itemToUpdate && quantity > 0) {
        itemToUpdate.quantity = quantity;
      } else if (itemToUpdate && quantity <= 0) {
        // Remove item if quantity is set to 0 or less
        state.items = state.items.filter(item => item.id !== id);
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

export default cartSlice.reducer;