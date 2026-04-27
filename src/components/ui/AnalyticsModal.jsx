import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BarChart3 } from 'lucide-react';
import BarChartFrame from '../../assets/Images/Bar chart in minimalist frame.png';
import TransactionAnalyticsChart from '../charts/TransactionAnalyticsChart';
import TransactionVelocityChart from '../charts/TransactionVelocityChart';
import analyticsService from '../../services/analyticsService';

const AnalyticsModal = ({ isOpen, onClose, title = "Generate Graph - Executive Summary", analyticsData, velocityData, isLoading = false }) => {
  // Handle escape key press
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleBackdropClick}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ 
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            animate={{ 
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{ 
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            transition={{ 
              type: "spring",
              stiffness: 300,
              damping: 30,
              duration: 0.3
            }}
            className="relative w-full max-w-5xl max-h-[95vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-2 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center gap-3 pl-4">
                <img src={BarChartFrame} alt="Executive" className="w-9 h-9" />
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{title}</h2>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/80 hover:bg-white text-gray-600 hover:text-gray-900 transition-colors shadow-sm"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="px-6 py-[15px]">
              {isLoading ? (
                <div className="flex items-center justify-center h-96">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
                  />
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                >
                  {/* Transaction Analytics Chart */}
                  <TransactionAnalyticsChart 
                    data={analyticsData}
                    isLoading={isLoading}
                  />
                  
                  {/* Transaction Velocity Chart */}
                  <TransactionVelocityChart 
                    data={velocityData}
                    isLoading={isLoading}
                  />
                </motion.div>
              )}
            </div>

                      </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default AnalyticsModal;
