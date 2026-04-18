import React from 'react';
import { motion } from 'framer-motion';
import FlowMatrix from '../ui/FlowMatrix';
import LiveFeed from '../ui/LiveFeed';
import FailureIntelligencePanel from '../ui/FailureIntelligencePanel';
import UPIIcon from '../../assets/Images/UPI_Switch.png';

/**
 * UPI Component - UPI Switch Monitoring Dashboard
 * Same structure as IMPS and BANL
 */
const UPISwitch = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full overflow-y-auto"
    >
      {/* Full Width Container - Vertical Stack Layout */}
      <div className="w-full mx-auto px-6 lg:px-8 h-full flex flex-col space-y-6 pb-10 overflow-y-auto no-scrollbar">
        
        {/* Section Header - UPI Switch Title with Icon */}
        <div className="flex items-center gap-3 mb-2">
          <img
            src={UPIIcon}
            alt="UPI Switch Icon"
            className="w-8 h-8 object-contain"
          />
          <h2 className="text-2xl font-bold text-[#055b65]">
            UPI Switch
          </h2>
        </div>

        {/* Section 1 - Flow Matrix (Dynamic Title & Image pass keli aahe) */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-6">
          <FlowMatrix 
            type="upi"
            title="UPI Switch"
            imageSrc={UPIIcon} 
          />
        </div>

        {/* Section 2 - Live Transaction Feed (Full Width) */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4 min-h-[500px] flex flex-col">
          <LiveFeed transactionType="upi" />
        </div>

        {/* Section 3 - Failure Intelligence Panel (Full Width) */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4 min-h-[900px] flex flex-col">
          <FailureIntelligencePanel />
        </div>
        
      </div>
    </motion.div>
  );
};

export default UPISwitch;