import React, { createContext, useContext, useState, useEffect } from 'react';
 
const AuthContext = createContext(null);
 
export function AuthProvider({ children }) {
  // CORRECT WAY: Check sessionStorage directly while initializing state
  // Hyamule useEffect chi vaat baghavi lagnar nahi, state direct 'true' set hoil
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('isAuthenticated') === 'true';
  });
 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
 
  // Hyachi garaj aata restore sathi nahi, fkt logging sathi thevu shakto
  useEffect(() => {
    console.log('[AuthContext] Current Auth Status:', isAuthenticated);
  }, [isAuthenticated]);
 
  const login = async (credentials) => {
    setLoading(true);
    setError(null);
 
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
 
      if (credentials.email === 'Tfl@123' && credentials.password === '12345678') {
        setIsAuthenticated(true);
        sessionStorage.setItem('isAuthenticated', 'true');
        return { success: true };
      } else {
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
 
  const logout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('isAuthenticated');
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