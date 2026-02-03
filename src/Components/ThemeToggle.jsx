import { useTheme } from '../Context/ThemeContext';

function ThemeToggle() {
  // Use the custom hook to get theme state and toggle function
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{
      padding: '10px',
      margin: '10px 0',
      backgroundColor: theme === 'light' ? '#f0f0f0' : '#333',
      borderRadius: '5px'
    }}>
      <h3>Theme Context Demo</h3>
      <p>Current theme: <strong>{theme}</strong></p>
      <button 
        onClick={toggleTheme}
        style={{
          padding: '8px 16px',
          backgroundColor: theme === 'light' ? '#333' : '#f0f0f0',
          color: theme === 'light' ? 'white' : 'black',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
      <p style={{ fontSize: '14px', marginTop: '10px' }}>
        This component uses <strong>Context API</strong> for state management.
      </p>
    </div>
  );
}

export default ThemeToggle;