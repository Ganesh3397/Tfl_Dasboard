import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Cookie helper functions
const setCookie = (name, value, days = 30) => {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Strict`;
};

const getCookie = (name) => {
  return document.cookie.split('; ').reduce((r, v) => {
    const parts = v.split('=');
    return parts[0] === name ? decodeURIComponent(parts[1]) : r;
  }, '');
};

const removeCookie = (name) => {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

/**
 * CLEAN Authentication Context - No Firebase/OTP/MFA logic
 * Only hardcoded credentials with strict false initial state
 */
export function AuthProvider({ children }) {
  // MANDATORY: Default to false - application MUST start at login page
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ONE-TIME SESSION RESTORE: Check both localStorage and cookies on first load
  useEffect(() => {
    const storedAuth = localStorage.getItem('isAuthenticated');
    const cookieAuth = getCookie('isAuthenticated');
    
    // Trust either storage mechanism
    const isValidAuth = storedAuth === 'true' || cookieAuth === 'true';
    
    if (isValidAuth) {
      // Sync both storage mechanisms
      localStorage.setItem('isAuthenticated', 'true');
      setCookie('isAuthenticated', 'true', 30); // 30 days
      setIsAuthenticated(true);
    } else {
      // Clear any invalid session data
      localStorage.removeItem('isAuthenticated');
      removeCookie('isAuthenticated');
    }
  }, []); // Empty dependency array - runs only once

  /**
   * Strict login function with hardcoded credentials only
   * @param {Object} credentials - Login credentials
   * @returns {Promise<Object>} Login result
   */
  const login = async (credentials) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate brief network delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));

      // STRICT: Only accept exact hardcoded credentials
      if (credentials.email === 'Tfl@123' && credentials.password === '12345678') {
        // Successful login - set both localStorage and cookie
        setIsAuthenticated(true);
        localStorage.setItem('isAuthenticated', 'true');
        setCookie('isAuthenticated', 'true', 30); // 30 days
        return { success: true };
      } else {
        // Failed login
        const errorMsg = 'Invalid email or password';
        setError(errorMsg);
        return { success: false, error: errorMsg };
      }
    } catch (err) {
      const errorMsg = 'Login failed. Please try again.';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logout function - completely clear authentication state from all storage
   */
  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    removeCookie('isAuthenticated');
    setError(null);
  };

  const value = {
    isAuthenticated,
    loading,
    error,
    login,
    logout,
    setError
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
