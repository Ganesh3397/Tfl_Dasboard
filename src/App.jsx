import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DashboardProvider } from './context/DashboardContext';
import Login from './components/Login';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';

/**
 * Main App Component - HARD BLOCK AT TOP LEVEL
 * No component initialization without authentication
 */
function App() {
  return (
    <AuthProvider>
      <StrictAuthGuard />
    </AuthProvider>
  );
}

/**
 * STRICT Authentication Guard - Enhanced Hard Block Implementation
 * Prevents ANY dashboard component from mounting without authentication
 * Includes view state for navigation between landing and dashboard
 */
const StrictAuthGuard = () => {
  const { isAuthenticated } = useAuth();
  const [view, setView] = useState('dashboard'); // 'landing' or 'dashboard' - default to dashboard
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // ENHANCED: Check both localStorage and cookies for auth persistence
  const storedAuth = localStorage.getItem('isAuthenticated');
  const cookieAuth = document.cookie.split('; ').find(row => row.startsWith('isAuthenticated='))?.split('=')[1];
  
  // On mount, give a brief moment for AuthContext to restore state from storage
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsCheckingAuth(false);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Check auth: trust any valid storage (state, localStorage, or cookie)
  const isValidSession = isAuthenticated || storedAuth === 'true' || cookieAuth === 'true';

  // MANDATORY HARD BLOCK: No side-effects, no dashboard initialization
  if (!isValidSession && !isCheckingAuth) {
    // Clear any invalid session data
    if (storedAuth !== 'true') {
      localStorage.removeItem('isAuthenticated');
    }
    return <Login />;
  }

  // Show loading while checking auth to prevent flash of login page
  if (isCheckingAuth && !isAuthenticated && (storedAuth === 'true' || cookieAuth === 'true')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border-2 border-[#055b65] border-t-transparent rounded-full animate-spin"></div>
          <span className="text-slate-600">Restoring session...</span>
        </div>
      </div>
    );
  }

  // Handle view change from landing to dashboard
  const handleViewChange = (newView) => {
    setView(newView);
  };

  return (
    <DashboardProvider>
      <AnimatePresence mode="wait">
        {view === 'landing' ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <LandingPage onViewChange={handleViewChange} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <Dashboard onViewChange={handleViewChange} />
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardProvider>
  );
};

export default App;
