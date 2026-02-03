import { useUser } from '../Context/UserContext';
import { useState } from 'react';

function UserProfile() {
  // Use the custom hook to get user state and functions
  const { user, isLoggedIn, login, logout } = useUser();
  
  // Local state for login form
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() && email.trim()) {
      login({
        name: username,
        email: email
      });
      setUsername('');
      setEmail('');
    }
  };

  const handleDemoLogin = () => {
    login({
      name: 'John Doe',
      email: 'john@example.com'
    });
  };

  return (
    <div style={{
      padding: '20px',
      margin: '10px 0',
      border: '1px solid #ddd',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9'
    }}>
      <h3>User Authentication (Context API)</h3>
      
      {isLoggedIn ? (
        <div>
          <div style={{
            backgroundColor: '#4CAF50',
            color: 'white',
            padding: '10px',
            borderRadius: '5px',
            marginBottom: '15px'
          }}>
            <p>✅ Logged In Successfully</p>
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <p><strong>User Information:</strong></p>
            <p>👤 Name: {user.name}</p>
            <p>📧 Email: {user.email}</p>
          </div>
          
          <button 
            onClick={logout}
            style={{
              padding: '10px 20px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      ) : (
        <div>
          <p style={{ marginBottom: '15px' }}>🔒 Please login to continue</p>
          
          <form onSubmit={handleLogin} style={{ marginBottom: '15px' }}>
            <div style={{ marginBottom: '10px' }}>
              <input
                type="text"
                placeholder="Enter your name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  padding: '8px',
                  width: '100%',
                  marginBottom: '10px',
                  borderRadius: '4px',
                  border: '1px solid #ccc'
                }}
              />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  padding: '8px',
                  width: '100%',
                  marginBottom: '10px',
                  borderRadius: '4px',
                  border: '1px solid #ccc'
                }}
              />
            </div>
            <button 
              type="submit"
              style={{
                padding: '8px 16px',
                backgroundColor: '#2196F3',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginRight: '10px'
              }}
            >
              Login
            </button>
          </form>
          
          <p style={{ margin: '10px 0' }}>OR</p>
          
          <button 
            onClick={handleDemoLogin}
            style={{
              padding: '8px 16px',
              backgroundColor: '#FF9800',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Quick Login as Demo User
          </button>
        </div>
      )}
      
      <p style={{ 
        fontSize: '14px', 
        marginTop: '15px',
        padding: '10px',
        backgroundColor: '#e8f4fd',
        borderRadius: '4px'
      }}>
        This component uses <strong>Context API</strong> for user authentication state.
      </p>
    </div>
  );
}

export default UserProfile;