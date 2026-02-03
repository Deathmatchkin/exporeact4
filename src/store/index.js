import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import cartReducer from './slices/cartSlice';

// Function to load state from localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('reduxState');
    if (serializedState === null) {
      return undefined; // Let reducers initialize the state
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.warn('Could not load state from localStorage:', err);
    return undefined;
  }
};

// Function to save state to localStorage
const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('reduxState', serializedState);
  } catch (err) {
    console.warn('Could not save state to localStorage:', err);
  }
};

// Load initial state from localStorage
const preloadedState = loadState();

// Create the Redux store
export const store = configureStore({
  reducer: {
    counter: counterReducer, // Handles counter state
    cart: cartReducer,       // Handles cart state
  },
  preloadedState, // Start with saved state if available
});

// Subscribe to store changes and save to localStorage
store.subscribe(() => {
  saveState(store.getState());
});

export default store;