import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react'; // Icon sathi
import FailureIntelligencePanel from '../ui/FailureIntelligencePanel';

/**
 * FailureAnalysis Component
 * Fixed: Added scrolling, padding, and consistent header
 */
const FailureAnalysis = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      // Full height ani scroll enable kela aahe
      className="h-full overflow-y-auto"
    >
      {/* Wrapper for consistent spacing */}
      <div className="w-full mx-auto px-6 lg:px-8 h-full flex flex-col space-y-6 pb-10 overflow-y-auto no-scrollbar">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mt-4 mb-2">
          <div className="p-2 bg-red-50 rounded-lg">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#055b65]">
              Failure Intelligence Analysis
            </h2>
            <p className="text-sm text-gray-500">Detailed error patterns and root cause analysis</p>
          </div>
        </div>

        {/* Intelligence Panel inside Glassmorphism container */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4">
          <FailureIntelligencePanel />
        </div>
        
      </div>
    </motion.div>
  );
};

export default FailureAnalysis;