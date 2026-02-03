import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearCart } from '../store/slices/cartSlice';
import { selectAllItems, selectTotal, selectItemCount } from '../store/slices/cartSlice';

function ShoppingCart() {
  // Get cart data from Redux store using selectors
  const items = useSelector(selectAllItems);
  const total = useSelector(selectTotal);
  const itemCount = useSelector(selectItemCount);
  
  // Get dispatch function
  const dispatch = useDispatch();

  // Sample products for demonstration
  const products = [
    { id: 1, name: 'Laptop', price: 999, description: 'High-performance laptop' },
    { id: 2, name: 'Mouse', price: 25, description: 'Wireless mouse' },
    { id: 3, name: 'Keyboard', price: 75, description: 'Mechanical keyboard' },
    { id: 4, name: 'Monitor', price: 299, description: '27-inch 4K monitor' },
    { id: 5, name: 'Headphones', price: 150, description: 'Noise-cancelling headphones' },
  ];

  return (
    <div style={{
      padding: '20px',
      margin: '10px 0',
      border: '1px solid #ddd',
      borderRadius: '8px',
      backgroundColor: '#fff'
    }}>
      <h3>Shopping Cart (Redux Toolkit)</h3>
      
      <div style={{ 
        backgroundColor: '#2196F3', 
        color: 'white',
        padding: '10px',
        borderRadius: '5px',
        marginBottom: '20px'
      }}>
        <p style={{ margin: 0 }}>
          🛒 Cart Summary: <strong>{itemCount} items</strong> | 
          Total: <strong>${total.toFixed(2)}</strong>
        </p>
      </div>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {/* Products Section */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h4>Available Products</h4>
          <p style={{ color: '#666', marginBottom: '15px' }}>
            Click "Add to Cart" to add products
          </p>
          
          {products.map(product => (
            <div 
              key={product.id}
              style={{
                border: '1px solid #eee',
                borderRadius: '6px',
                padding: '15px',
                marginBottom: '10px',
                backgroundColor: '#f9f9f9'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h5 style={{ margin: '0 0 5px 0' }}>{product.name}</h5>
                  <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#666' }}>
                    {product.description}
                  </p>
                  <p style={{ margin: 0, fontWeight: 'bold', color: '#4CAF50' }}>
                    ${product.price}
                  </p>
                </div>
                <button 
                  onClick={() => dispatch(addItem(product))}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Cart Items Section */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4>Your Cart Items</h4>
            {items.length > 0 && (
              <button 
                onClick={() => dispatch(clearCart())}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#f44336',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Clear Cart
              </button>
            )}
          </div>
          
          {items.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
              backgroundColor: '#f5f5f5',
              borderRadius: '6px',
              border: '2px dashed #ddd'
            }}>
              <p style={{ fontSize: '18px', color: '#666' }}>🛒 Your cart is empty</p>
              <p style={{ color: '#999' }}>Add some products from the list!</p>
            </div>
          ) : (
            <div>
              {items.map(item => (
                <div 
                  key={item.id}
                  style={{
                    border: '1px solid #eee',
                    borderRadius: '6px',
                    padding: '15px',
                    marginBottom: '10px',
                    backgroundColor: '#fff',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <h5 style={{ margin: '0 0 5px 0' }}>{item.name}</h5>
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                      <span style={{ fontSize: '14px', color: '#666' }}>
                        Quantity: <strong>{item.quantity}</strong>
                      </span>
                      <span style={{ fontSize: '14px', color: '#666' }}>
                        Price: <strong>${item.price}</strong> each
                      </span>
                      <span style={{ fontSize: '14px', color: '#4CAF50', fontWeight: 'bold' }}>
                        Subtotal: ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={() => dispatch(removeItem(item.id))}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#ff9800',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
              
              {/* Cart Summary */}
              <div style={{
                marginTop: '20px',
                padding: '20px',
                backgroundColor: '#e8f5e9',
                borderRadius: '6px',
                border: '1px solid #4CAF50'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ margin: '0 0 5px 0' }}>Order Summary</h4>
                    <p style={{ margin: 0, color: '#666' }}>
                      {itemCount} item{itemCount !== 1 ? 's' : ''} in cart
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#666' }}>Total Amount</p>
                    <h3 style={{ margin: 0, color: '#4CAF50' }}>${total.toFixed(2)}</h3>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <div style={{ 
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#fff3e0',
        borderRadius: '6px',
        border: '1px solid #ff9800'
      }}>
        <h4 style={{ margin: '0 0 10px 0' }}>📝 Redux Features Demonstrated:</h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <span style={{
            padding: '4px 8px',
            backgroundColor: '#e3f2fd',
            borderRadius: '4px',
            fontSize: '13px'
          }}>State Management</span>
          <span style={{
            padding: '4px 8px',
            backgroundColor: '#f3e5f5',
            borderRadius: '4px',
            fontSize: '13px'
          }}>Actions & Reducers</span>
          <span style={{
            padding: '4px 8px',
            backgroundColor: '#e8f5e9',
            borderRadius: '4px',
            fontSize: '13px'
          }}>Selectors</span>
          <span style={{
            padding: '4px 8px',
            backgroundColor: '#fff3e0',
            borderRadius: '4px',
            fontSize: '13px'
          }}>LocalStorage Persistence</span>
          <span style={{
            padding: '4px 8px',
            backgroundColor: '#fce4ec',
            borderRadius: '4px',
            fontSize: '13px'
          }}>Redux DevTools</span>
        </div>
      </div>
      
      <p style={{ 
        fontSize: '14px', 
        marginTop: '15px',
        padding: '10px',
        backgroundColor: '#e8f4fd',
        borderRadius: '4px'
      }}>
        This component uses <strong>Redux Toolkit</strong> with advanced features:
        multiple selectors, complex state updates, and localStorage persistence.
        Try refreshing the page - your cart items will still be there!
      </p>
    </div>
  );
}

export default ShoppingCart;