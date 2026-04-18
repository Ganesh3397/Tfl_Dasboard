import React from 'react';
import { motion } from 'framer-motion';
import FlowMatrix from '../ui/FlowMatrix';
import LiveFeed from '../ui/LiveFeed';
import FailureIntelligencePanel from '../ui/FailureIntelligencePanel';
import IMPSIcon from '../../assets/Images/IMPS_Switch.png';

const IMPSSwitch = () => {
  return (
    <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="h-full overflow-y-auto"
    >
            {/* Full Width Container - Vertical Stack Layout */}
            <div className="w-full mx-auto px-6 lg:px-8 h-full flex flex-col space-y-6 pb-10 overflow-y-auto no-scrollbar">
              {/* Section Header - IMPS Switch Title with Icon */}
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={IMPSIcon}
                  alt="IMPS Switch Icon"
                  className="w-8 h-8 object-contain"
                />
                <h2 className="text-2xl font-bold text-[#055b65]">
                  IMPS Switch
                </h2>
              </div>

              <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-6">
                <FlowMatrix type="imps"
                  title="IMPS Switch"
                  imageSrc={IMPSIcon} />
              </div>

              {/* Section 2 - Live Transaction Feed (Full Width) */}
              <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4 min-h-[500px] flex flex-col">
                <LiveFeed transactionType="imps" />
              </div>

              {/* Section 3 - Failure Intelligence Panel (Full Width) */}
              <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4 min-h-[900px] flex flex-col">
                <FailureIntelligencePanel />
              </div>
            </div>
          </motion.div>
        );
   };

export default IMPSSwitch;
