import { createContext, useState, useContext } from 'react';

// 1. Create the context
const UserContext = createContext();

// 2. Create the Provider component
export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Function to log in a user
  const login = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  // Function to log out a user
  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  // 3. Provide user state and functions to all children
  return (
    <UserContext.Provider value={{ 
      user, 
      isLoggedIn, 
      login, 
      logout 
    }}>
      {children}
    </UserContext.Provider>
  );
}

// 4. Create a custom hook to use the user context
export const useUser = () => useContext(UserContext);