import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, Eye, EyeOff, AlertTriangle, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import tflLogo from '../assets/Images/TFL_logo.png';


const LoginForm = () => {
  const { login, loading, error, setError } = useAuth();
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  /**
   * Handle form submission with strict hardcoded credential validation
   * @param {Event} e - Form submission event
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    setError(null);
    
    // Validate form fields
    if (!credentials.email.trim() || !credentials.password.trim()) {
      setError('Please enter email and password');
      return;
    }
    
    // STRICT: Direct credential comparison with exact values
    if (credentials.email === "Tfl@123" && credentials.password === "12345678") {
      // Only after successful match, call login and save to localStorage
      try {
        const result = await login(credentials);
        
        if (result.success) {
          // AuthContext handles setIsAuthenticated(true) and localStorage save
          console.log('Login successful - redirecting to dashboard');
        }
      } catch (error) {
        console.error('Login error:', error);
        setError('Login failed. Please try again.');
      }
    } else {
      // Immediate error for incorrect credentials
      setError('Invalid email or password');
    }
  };

  /**
   * Handle input changes and clear errors when user types
   * @param {Event} e - Input change event
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (error) {
      setError(null);
    }
  };

  // Check if form is valid
  const isFormValid = credentials.email.trim() && credentials.password.trim();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/90 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-white/60 p-6 px-8 w-full max-w-md backdrop-blur-sm overflow-hidden"
    >
      {/* Header */}
      <div className="text-center mb-2">
        {/* TFL Monitoring Header Text */}
        <h2 className="text-xl font-bold text-[#055b65] mb-4 tracking-wide">TFL Monitoring</h2>
        <div className="w-48 h-32 mx-auto mb-6 flex items-center justify-center">
          <img
            src={tflLogo}
            alt="Trust Fintech Limited"
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">TFL Switching Monitoring Dashboard</h1>
        {/* <p className="text-gray-600 text-sm">Monitoring System Access</p> */}
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-red-50 border border-red-200 rounded-lg p-4"
          >
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <span className="text-sm text-red-800 font-medium">{error}</span>
            </div>
          </motion.div>
        )}

        {/* Email Input */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
            User Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={credentials.email}
              onChange={handleInputChange}
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#055b65]/20 focus:border-[#055b65] focus:shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)] text-sm transition-all duration-200 bg-gray-50/50"
              placeholder="Enter your email"
              disabled={loading}
            />
          </div>
        </div>

        {/* Password Input */}
        <div>
          <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={credentials.password}
              onChange={handleInputChange}
              className="block w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-colors"
              placeholder="Enter your password"
              disabled={loading}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
              onClick={() => setShowPassword(!showPassword)}
              disabled={loading}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          disabled={loading || !isFormValid}
          className="w-full flex justify-center items-center py-2.5 px-4 border border-slate-300 rounded-xl shadow-lg shadow-slate-300/30 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 hover:shadow-blue-300/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {loading ? (
            <div className="flex items-center space-x-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full"
              />
              <span>Signing in...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Login</span>
            </div>
          )}
        </button>
      </form>
    </motion.div>
  );
};

/**
 * Main Login Component
 * Renders the login form with proper background and layout
 */
const Login = () => {
  const { isAuthenticated } = useAuth();

  // If already authenticated, don't render login page
  // The AuthGuard in App.jsx will handle redirecting to LandingPage
  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="h-screen max-h-screen bg-gradient-to-br from-[#F0F9FA] via-[#E8F4F8] to-[#E3F2FD] flex items-center justify-center px-4 py-4 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      {/* Login Form Container */}
      <div className="w-full max-w-md relative z-10">
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
