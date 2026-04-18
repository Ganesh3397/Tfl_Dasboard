import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react'; 
import TransactionTracePanel from '../ui/TransactionTracePanel';

const TransactionTrace = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
   
      className="h-full flex flex-col overflow-hidden"
    >
      {/* Main Wrapper */}
      <div className="w-full mx-auto px-6 lg:px-8 h-full flex flex-col space-y-6 pb-10 overflow-y-auto no-scrollbar">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mt-4 mb-2">
          <div className="p-2 bg-purple-50 rounded-lg shadow-sm">
            <Search className="w-8 h-8 text-purple-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#055b65]">
              Transaction Trace Logs
            </h2>
            <p className="text-sm text-gray-500 font-medium">TFL Section 9 - End-to-End Transaction Tracking</p>
          </div>
        </div>

       
        <div className="flex-1 min-h-[600px] backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-8 flex flex-col shadow-xl">
          <TransactionTracePanel />
        </div>
        
      </div>
    </motion.div>
  );
};

export default TransactionTrace;