import { createSlice } from '@reduxjs/toolkit';

// 1. Create a slice using createSlice
const counterSlice = createSlice({
  // Name of the slice (will appear in Redux DevTools)
  name: 'counter',
  
  // Initial state
  initialState: {
    value: 0,
  },
  
  // Reducers - functions that update the state
  reducers: {
    // Increment by 1
    increment: (state) => {
      state.value += 1;
    },
    
    // Decrement by 1
    decrement: (state) => {
      state.value -= 1;
    },
    
    // Increment by a specific amount
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
    
    // Reset to 0
    reset: (state) => {
      state.value = 0;
    },
  },
});

// 2. Export the action creators (functions we call to update state)
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;

// 3. Export the reducer (handles state updates)
export default counterSlice.reducer;