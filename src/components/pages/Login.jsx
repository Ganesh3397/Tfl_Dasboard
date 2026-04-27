import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Footer from '../layout/Footer';
import tflLogo from '../../assets/Images/TFL_logo(2).png';
import userIdIcon from '../../assets/Images/user_Id.png';
import passwordIcon from '../../assets/Images/password.png';

const LoginForm = () => {
  const { login, loading, error, setError } = useAuth();
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!credentials.email.trim() || !credentials.password.trim()) {
      setError('Please enter email and password');
      return;
    }

    if (credentials.email === "Tfl@123" && credentials.password === "12345678") {
      try {
        const result = await login(credentials);
        if (result.success) {
          console.log('Login successful - redirecting to dashboard');
        }
      } catch (error) {
        console.error('Login error:', error);
        setError('Login failed. Please try again.');
      }
    } else {
      setError('Invalid email or password');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));

    if (error) {
      setError(null);
    }
  };

  const isFormValid = credentials.email.trim() && credentials.password.trim();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-white/80 p-12 w-100 max-w-sm overflow-hidden" style={{ backgroundColor: 'rgb(229 229 209 / 50%)' }}
    >
      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* User Id Input */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex items-center gap-2 w-28 shrink-0">
            <img src={userIdIcon} alt="User" className="w-5 h-5 object-contain" />
            <label htmlFor="email" className="text-sm font-semibold text-slate-700 whitespace-nowrap">
              User Id
            </label>
          </div>
          <div className="relative flex-1">
            <input
              id="email"
              name="email"
              type="email"
              required
              value={credentials.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-slate-200/80 rounded-lg focus:outline-none text-sm transition-all duration-200 bg-white text-slate-700 [&:-webkit-autofill]:bg-white [&:-webkit-autofill]:text-slate-700 [&:-webkit-autofill]:shadow-[inset_0_0_0px_1000px_white]"
              placeholder="Tfl@123"
              disabled={loading}
            />
          </div>
        </div>

        {/* Password Input */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2 w-28 shrink-0">
            <img src={passwordIcon} alt="Password" className="w-5 h-5 object-contain" />
            <label htmlFor="password" className="text-sm font-semibold text-slate-700 whitespace-nowrap">
              Password
            </label>
          </div>
          <div className="relative flex-1">
            <input
              id="password"
              name="password"
              type="password"
              required
              value={credentials.password}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-slate-200/80 rounded-lg focus:outline-none text-sm transition-all duration-200 bg-white text-slate-700 [&:-webkit-autofill]:bg-white [&:-webkit-autofill]:text-slate-700 [&:-webkit-autofill]:shadow-[inset_0_0_0px_1000px_white]"
              placeholder="••••••••"
              disabled={loading}
            />
          </div>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          disabled={loading || !isFormValid}
          className="w-full flex justify-center items-center py-3 px-4 rounded-xl text-sm font-bold text-white bg-[#0d7377] hover:bg-[#14919b] transition-colors duration-200 shadow-md"
        >
          {loading ? (
            <div className="flex items-center space-x-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <span>Login</span>
            </div>
          )}
        </button>
      </form>
    </motion.div>
  );
};

const Login = () => {
  const { isAuthenticated, error, setError } = useAuth();

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, setError]);

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="h-screen max-h-screen bg-white flex flex-col px-4 py-8 overflow-hidden relative">
      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, x: 20, y: -10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 20, y: -10 }}
          className="fixed top-4 right-4 bg-red-50 border border-red-200 rounded-lg p-3 shadow-lg z-50 max-w-xs"
        >
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="text-sm text-red-800 font-medium">{error}</span>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-400 hover:text-red-600 transition-colors flex-shrink-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <img
            src={tflLogo}
            alt="Trust Fintech Limited"
            className="h-20 object-contain"
          />
        </motion.div>
        <LoginForm />
      </div>
      <Footer />
    </div>
  );
};

export default Login;