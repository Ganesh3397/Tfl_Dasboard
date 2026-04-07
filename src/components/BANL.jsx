import React from 'react';
import { motion } from 'framer-motion';
import LiveFeed from './LiveFeed';
import FailureIntelligencePanel from './FailureIntelligencePanel';
import FlowMatrix from './FlowMatrix';

/**
 * BANL Component - BANL Switch Monitoring Dashboard
 * 
 * Features:
 * - Horizontal side-by-side layout with Live Transaction Feed and Failure Intelligence Panel
 * - Glassmorphism styling consistent with Overview cards
 * - Responsive design (flex-col on mobile, flex-row on desktop)
 */
const BANL = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-full"
    >
      {/* Full Width Container - Vertical Stack Layout */}
      <div className="w-full mx-auto px-6 lg:px-8 min-h-full flex flex-col space-y-6 pb-10">
        {/* Section 1 - 4-Stage Flow Matrix */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-6">
          <FlowMatrix type="banl" />
        </div>

        {/* Section 2 - Live Transaction Feed (Full Width) */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4 min-h-[500px] flex flex-col">
          <LiveFeed transactionType="banl" />
        </div>

        {/* Section 3 - Failure Intelligence Panel (Full Width) */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4 min-h-[500px] flex flex-col">
          <FailureIntelligencePanel />
        </div>
      </div>
    </motion.div>
  );
};

export default BANL;
