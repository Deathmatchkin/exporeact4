import { Provider } from 'react-redux';
import { ThemeProvider } from './Context/ThemeContext';
import { UserProvider } from './Context/UserContext';
import store from './store';
import ThemeToggle from './Components/ThemeToggle';
import UserProfile from './Components/UserProfile';
import Counter from './Components/Counter';
import ShoppingCart from './Components/ShoppingCart';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <UserProvider>
          <div className="app">
            <h1>State Management Demo</h1>
            <p>Experiment 4: Context API + Redux Toolkit</p>
            
            <div className="components-grid">
              <ThemeToggle />
              <UserProfile />
              <Counter />
              <ShoppingCart />
            </div>
            
            <footer>
              <p>Refresh page to see state persistence in localStorage</p>
            </footer>
          </div>
        </UserProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;