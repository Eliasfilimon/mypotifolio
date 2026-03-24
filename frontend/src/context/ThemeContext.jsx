// Reusable theme context for dark/light mode toggle
import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  // Save theme preference to localStorage
  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const newState = !prev;
      localStorage.setItem('theme', newState ? 'dark' : 'light');
      return newState;
    });
  };

  const theme = {
    isDarkMode,
    toggleTheme,
    bg: isDarkMode ? '#264653' : '#F4F4F4',
    text: isDarkMode ? '#F4F4F4' : '#264653',
    cardBg: isDarkMode ? '#1a1a1a' : '#FFFFFF',
    borderColor: isDarkMode ? '#333333' : '#e5e5e5',
  };

  return (
    <ThemeContext.Provider value={{ ...theme, isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
