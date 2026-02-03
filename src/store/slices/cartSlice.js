import { createSlice } from '@reduxjs/toolkit';

// 1. Create a slice for shopping cart
const cartSlice = createSlice({
  name: 'cart',
  
  // Initial state with empty items array and total = 0
  initialState: {
    items: [],
    total: 0,
  },
  
  // Reducers for cart operations
  reducers: {
    // Add item to cart
    addItem: (state, action) => {
      const item = action.payload; // Get the item from action payload
      const existing = state.items.find(i => i.id === item.id);
      
      if (existing) {
        // If item already exists, increase quantity
        existing.quantity += 1;
      } else {
        // If new item, add with quantity 1
        state.items.push({ ...item, quantity: 1 });
      }
      // Update total price
      state.total += item.price;
    },
    
    // Remove item from cart
    removeItem: (state, action) => {
      const id = action.payload; // Get item id
      const item = state.items.find(i => i.id === id);
      
      if (item) {
        // Subtract item price * quantity from total
        state.total -= item.price * item.quantity;
        // Remove item from array
        state.items = state.items.filter(i => i.id !== id);
      }
    },
    
    // Clear entire cart
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    },
  },
});

// 2. Export action creators
export const { addItem, removeItem, clearCart } = cartSlice.actions;

// 3. Export selectors (functions to get data from state)
export const selectAllItems = (state) => state.cart.items;
export const selectTotal = (state) => state.cart.total;
export const selectItemCount = (state) => 
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

// 4. Export the reducer
export default cartSlice.reducer;