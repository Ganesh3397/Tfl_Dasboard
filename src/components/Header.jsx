import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { User, LogOut, Settings, Clock, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import corporateLogo from '../assets/Images/Corporate logo and branding design.png';

const Header = ({ onMenuToggle, isSidebarOpen }) => {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const userMenuRef = useRef(null);

  // Update time every second for live digital clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  // Format time for premium digital display
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  // Format date
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <header className="w-full bg-[#055b65] text-white px-4 py-3 shadow-md sticky top-0 z-50">
      <div className="flex items-center justify-between">
        {/* Far Left - Menu Toggle + Logo */}
        <div className="flex items-center w-56 gap-3">
          {/* Hamburger Menu Button */}
          <motion.button
            onClick={onMenuToggle}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
            aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          >
            <Menu className="w-5 h-5 text-white" />
          </motion.button>

          <motion.div 
            className="h-8 w-auto flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            {/* Logo */}
            <div className="h-10 w-auto flex items-center justify-center">
              <img src={corporateLogo} alt="Trust Fintech" className="h-10 w-auto object-contain" />
            </div>
            <div className="hidden lg:flex flex-col">
              <span className="text-white font-semibold text-xs leading-tight"></span>
              <span className="text-white/70 text-[10px]"></span>
            </div>
          </motion.div>
        </div>

        {/* Center - Dashboard Title */}
        <motion.h1 
          className="text-lg font-bold text-white text-center flex-grow flex justify-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          TFL Switch Monitoring System
        </motion.h1>

        {/* Far Right - Clock and User Profile */}
        <div className="flex items-center gap-4 w-56 justify-end">
          {/* Digital Clock */}
          <motion.div 
            className="hidden md:flex flex-col items-end"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <div className="flex items-center gap-1.5 text-white">
              <Clock className="w-3 h-3" />
              <span 
                className="text-base font-mono font-bold tracking-wider"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {formatTime(currentTime)}
              </span>
            </div>
            <span className="text-[10px] text-white/70 font-medium tracking-wide uppercase">
              {formatDate(currentTime)}
            </span>
          </motion.div>

          {/* User Profile */}
          <div className="relative" ref={userMenuRef}>
            <motion.button
              onClick={() => setShowUserMenu(!showUserMenu)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center text-white hover:text-white transition-colors p-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20"
            >
              <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md">
                <User className="w-3.5 h-3.5 text-[#055b65]" />
              </div>
            </motion.button>

            {/* User Dropdown */}
            {showUserMenu && (
              <motion.div 
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2, type: "spring" }}
                className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 overflow-hidden"
              >
                {/* Decorative gradient line */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#055b65] to-transparent" />
                
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-sm font-semibold text-[#0a2533]">{user?.name}</p>
                  <p className="text-xs text-slate-500">{user?.email}</p>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-[#f0f9fa] text-[#055b65] mt-2 border border-[#cdeced]">
                    {user?.role}
                  </span>
                </div>
                
                <button className="w-full px-4 py-2.5 text-left text-sm text-slate-600 hover:text-[#0a2533] hover:bg-slate-50 flex items-center space-x-3 transition-colors">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>
                
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:text-red-700 hover:bg-red-50 flex items-center space-x-3 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
