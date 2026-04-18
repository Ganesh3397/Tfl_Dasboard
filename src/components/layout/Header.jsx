import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { User, LogOut, Settings, Clock, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import HeaderLogo from '../../assets/Images/TFL_logo(2).png';

const Header = ({ onMenuToggle, isSidebarOpen }) => {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const userMenuRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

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

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    
    <header className="w-full bg-white text-gray-800 px-6 py-2 shadow-md fixed top-0 left-0 right-0 z-50 border-b border-slate-200">
      <div className="flex items-center justify-between">
        
        {/* Left Side - Toggle + Expanded Logo */}
        <div className="flex items-center gap-6 flex-shrink-0">
          <motion.button
            onClick={onMenuToggle}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg bg-cyan-100/50 hover:bg-cyan-200/50 border border-cyan-200/50 transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </motion.button>

          <motion.div
            className="flex items-center gap-4 min-w-[300px]"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
           
            <img 
              src={HeaderLogo} 
              alt="TFL Logo" 
              className="h-12 w-auto object-contain drop-shadow-sm" 
            />
          </motion.div>
        </div>

        <div className="flex-grow"></div>

        {/* Right Side - Clock & Profile */}
        <div className="flex items-center gap-6 justify-end">
          <motion.div className="hidden md:flex flex-col items-end">
            <div className="flex items-center gap-2 text-gray-800">
              <Clock className="w-4 h-4 text-cyan-600" />
              <span className="text-base font-mono font-bold tracking-wider tabular-nums">
                {formatTime(currentTime)}
              </span>
            </div>
            <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-widest">
              {formatDate(currentTime)}
            </span>
          </motion.div>

          {/* Profile Section */}
          <div className="relative" ref={userMenuRef}>
            <motion.button
              onClick={() => setShowUserMenu(!showUserMenu)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-1.5 rounded-full bg-slate-50 border border-slate-200 hover:border-cyan-300 transition-all"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <User className="w-5 h-5 text-white" />
              </div>
            </motion.button>

            {showUserMenu && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-3 w-60 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50"
              >
                <div className="px-5 py-4 border-b border-slate-50">
                  <p className="text-sm font-bold text-slate-800">{user?.name || 'User'}</p>
                  <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                </div>
                <button onClick={handleLogout} className="w-full px-5 py-3 text-left text-sm text-red-500 hover:bg-red-50 flex items-center gap-3 transition-colors">
                  <LogOut className="w-4 h-4" />
                  <span className="font-medium">Logout</span>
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