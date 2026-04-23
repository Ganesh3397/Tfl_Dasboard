import React from 'react';
import { motion } from 'framer-motion';
// Path verify kara: ../../assets/Images/NPCL_Link.png
import NPCI_Link_Img from '../../assets/Images/NPCL_Link.png'; 
import NPCIConnectivityMonitor from '../ui/NPCIConnectivityMonitor';

/**
 * NPCILink Component - Connectivity Monitoring Dashboard
 */
const NPCILink = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full overflow-y-auto"
    >
      {/* Full Width Container */}
      <div className="w-full mx-auto px-6 lg:px-8 h-full flex flex-col space-y-6 pb-10 overflow-y-auto no-scrollbar">
        
        {/* Section Header with Logo */}
        <div className="flex items-center gap-3 mb-2 mt-4">
          <div className="p-1 bg-white/10 rounded-lg">
            <img
              src={NPCI_Link_Img}
              alt="NPCI Link Icon"
              className="w-8 h-8 object-contain"
            />
          </div>
          <h2 className="text-2xl font-bold text-[#055b65]">
            NPCI Link
          </h2>
        </div>

        {/* Section 1 - Pass imageSrc as a Prop */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-6">
          <NPCIConnectivityMonitor imageSrc={NPCI_Link_Img} />
        </div>
        
      </div>
    </motion.div>
  );
};

export default NPCILink;