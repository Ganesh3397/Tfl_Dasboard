import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, AlertTriangle, User } from 'lucide-react';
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
  const [showPassword, setShowPassword] = useState(false);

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
      {/* Login Title */}
      

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-red-50 border border-red-200 rounded-lg p-3"
          >
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <span className="text-sm text-red-800 font-medium">{error}</span>
            </div>
          </motion.div>
        )}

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
              type={showPassword ? 'text' : 'password'}
              required
              value={credentials.password}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-slate-200/80 rounded-lg focus:outline-none text-sm transition-all duration-200 bg-white text-slate-700 pr-10 [&:-webkit-autofill]:bg-white [&:-webkit-autofill]:text-slate-700 [&:-webkit-autofill]:shadow-[inset_0_0_0px_1000px_white]"
              placeholder="••••••••"
              disabled={loading}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-teal-600 transition-colors"
              onClick={() => setShowPassword(!showPassword)}
              disabled={loading}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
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
              <span>Signing in...</span>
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
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="h-screen max-h-screen bg-white flex flex-col px-4 py-8 overflow-hidden relative">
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