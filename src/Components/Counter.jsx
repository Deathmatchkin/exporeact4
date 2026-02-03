import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount, reset } from '../store/slices/counterSlice';
import { useState } from 'react';

function Counter() {
  // Get the counter value from Redux store
  const count = useSelector((state) => state.counter.value);
  
  // Get dispatch function to send actions
  const dispatch = useDispatch();
  
  // Local state for custom increment amount
  const [customAmount, setCustomAmount] = useState('');

  const handleIncrementByAmount = () => {
    const amount = Number(customAmount);
    if (!isNaN(amount) && amount !== 0) {
      dispatch(incrementByAmount(amount));
      setCustomAmount('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleIncrementByAmount();
    }
  };

  return (
    <div style={{
      padding: '20px',
      margin: '10px 0',
      border: '1px solid #ddd',
      borderRadius: '8px',
      backgroundColor: '#fff'
    }}>
      <h3>Counter (Redux Toolkit)</h3>
      
      <div style={{
        fontSize: '48px',
        fontWeight: 'bold',
        textAlign: 'center',
        margin: '20px 0',
        color: count > 0 ? '#4CAF50' : count < 0 ? '#f44336' : '#333'
      }}>
        {count}
      </div>
      
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        marginBottom: '20px'
      }}>
        <button 
          onClick={() => dispatch(decrement())}
          style={{
            padding: '12px 24px',
            fontSize: '18px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          -1
        </button>
        
        <button 
          onClick={() => dispatch(reset())}
          style={{
            padding: '12px 24px',
            fontSize: '18px',
            backgroundColor: '#FF9800',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
        
        <button 
          onClick={() => dispatch(increment())}
          style={{
            padding: '12px 24px',
            fontSize: '18px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          +1
        </button>
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <h4>Custom Increment</h4>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input
            type="number"
            placeholder="Enter amount"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{
              padding: '8px',
              flex: 1,
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          <button 
            onClick={handleIncrementByAmount}
            disabled={!customAmount || isNaN(Number(customAmount)) || Number(customAmount) === 0}
            style={{
              padding: '8px 16px',
              backgroundColor: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              opacity: (!customAmount || isNaN(Number(customAmount)) || Number(customAmount) === 0) ? 0.5 : 1
            }}
          >
            Add Amount
          </button>
        </div>
        <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
          Enter a number and press "Add Amount" or Enter key
        </p>
      </div>
      
      <div style={{ 
        marginTop: '20px',
        padding: '10px',
        backgroundColor: '#f5f5f5',
        borderRadius: '4px'
      }}>
        <p style={{ margin: 0, fontSize: '14px' }}>
          <strong>Redux State:</strong> The counter value ({count}) is stored in Redux store.
          Try refreshing the page - the state persists in localStorage!
        </p>
      </div>
      
      <p style={{ 
        fontSize: '14px', 
        marginTop: '15px',
        padding: '10px',
        backgroundColor: '#e8f4fd',
        borderRadius: '4px'
      }}>
        This component uses <strong>Redux Toolkit</strong> for state management.
        Check Redux DevTools in browser to see actions being dispatched.
      </p>
    </div>
  );
}

export default Counter;