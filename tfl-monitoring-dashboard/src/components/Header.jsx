import React, { useState } from 'react';
import { Shield, User, LogOut, Bell, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout, mfaVerified } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <header className="w-full bg-[#001f3f] text-white px-6 py-4 shadow-lg">
      <div className="flex items-center justify-between">
        {/* Left Side - Dashboard Title */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-[#001f3f] font-bold text-lg">TFL</span>
            </div>
            <h1 className="text-2xl font-bold">TFL Switch Monitoring Dashboard</h1>
          </div>
        </div>
        
        {/* Right Side - User Info and Status */}
        <div className="flex items-center space-x-6">
          {/* MFA Status */}
          <div className={`flex items-center space-x-2 px-3 py-2 rounded-full ${
            mfaVerified ? 'bg-green-600' : 'bg-yellow-600'
          }`}>
            <Shield className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">
              MFA: {mfaVerified ? 'Verified' : 'Pending'}
            </span>
          </div>
          
          {/* System Status */}
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm">System Operational</span>
          </div>
          
          {/* Notifications */}
          <button className="relative p-2 text-gray-300 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm">{user?.name || 'User'}</span>
            </button>
            
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                <div className="px-4 py-2 border-b border-gray-200">
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                  <p className="text-xs text-gray-500">Role: {user?.role}</p>
                </div>
                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
          
          {/* Current Time */}
          <div className="text-sm text-gray-300">
            {new Date().toLocaleString()}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
