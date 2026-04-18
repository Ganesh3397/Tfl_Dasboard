import React from 'react';
import { motion } from 'framer-motion';
import { Satellite } from 'lucide-react'; // Icon साठी
import NPCIConnectivityMonitor from '../ui/NPCIConnectivityMonitor';

/**
 * NPCILink Component - Connectivity Monitoring
 * Fixed: Added scrolling and consistent layout wrapper
 */
const NPCILink = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      // Fixed: Adding height and overflow here
      className="h-full overflow-y-auto"
    >
      {/* Wrapper to match other pages like IMPS/BANL */}
      <div className="w-full mx-auto px-6 lg:px-8 h-full flex flex-col space-y-6 pb-10 overflow-y-auto no-scrollbar">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mt-4 mb-2">
          <div className="p-2 bg-slate-800/50 rounded-lg">
            <Satellite className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold text-[#055b65]">
            NPCI Link Connectivity
          </h2>
        </div>

        {/* Monitor Component inside Glassmorphism container */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-6">
          <NPCIConnectivityMonitor />
        </div>
        
      </div>
    </motion.div>
  );
};

export default NPCILink;