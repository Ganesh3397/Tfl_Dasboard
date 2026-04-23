import React from 'react';
import { motion } from 'framer-motion';
// Path verify kara: ../../assets/Images/Failure_Analysis.png
import Failure_Icon_Img from '../../assets/Images/Failure_Analysis.png'; 
import FailureIntelligencePanel from '../ui/FailureIntelligencePanel';

/**
 * FailureAnalysis Component
 * Section Header madhe Lucide icon kadhun Image replacement kelye.
 */
const FailureAnalysis = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full overflow-y-auto"
    >
      {/* Main Wrapper */}
      <div className="w-full mx-auto px-6 lg:px-8 h-full flex flex-col space-y-6 pb-10 overflow-y-auto no-scrollbar">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mt-4 mb-2">
          <div className="p-1 bg-white/10 rounded-lg shadow-sm border border-white/10">
            {/* Image Replacement */}
            <img 
              src={Failure_Icon_Img} 
              alt="Failure Analysis Icon" 
              className="w-10 h-10 object-contain"
            />
          </div>
          <div className="text-left">
            <h2 className="text-2xl font-bold text-[#055b65]">
              Failure Intelligence Analysis
            </h2>
            <p className="text-sm text-gray-500">Detailed error patterns and root cause analysis</p>
          </div>
        </div>

        {/* Intelligence Panel Container */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4">
          {/* imageSrc prop pathavne garjeche aahe child component sathi */}
          <FailureIntelligencePanel imageSrc={Failure_Icon_Img} />
        </div>
        
      </div>
    </motion.div>
  );
};

export default FailureAnalysis;