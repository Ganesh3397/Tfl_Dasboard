import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react'; // Live feed sathi Activity icon
import LiveFeed from '../ui/LiveFeed';

/**
 * LiveLogFeed Component
 * Fixed: Scrolling wrapper and consistent header styling
 */
const LiveLogFeed = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      // Scrolling sathi garjecha class
      className="h-full overflow-y-auto"
    >
      {/* Main Wrapper - Consistency sathi */}
      <div className="w-full mx-auto px-6 lg:px-8 h-full flex flex-col space-y-6 pb-10 overflow-y-auto no-scrollbar">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mt-4 mb-2">
          <div className="p-2 bg-blue-50 rounded-lg">
            <Activity className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#055b65]">
              Live System Logs
            </h2>
            <p className="text-sm text-gray-500">Real-time transaction monitoring and system events</p>
          </div>
        </div>

        {/* Live Feed Component inside Glassmorphism container */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4 min-h-[600px] flex flex-col">
          <LiveFeed />
        </div>
        
      </div>
    </motion.div>
  );
};

export default LiveLogFeed;