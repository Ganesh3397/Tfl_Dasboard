import React from 'react';
import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react'; 
import BankTenantView from '../ui/BankTenantView';

/**
 * BankView Component
 * Fixed: Added scrolling wrapper and consistent header styling
 */
const BankView = () => {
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
          <div className="p-2 bg-emerald-50 rounded-lg">
            <Building2 className="w-8 h-8 text-emerald-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#055b65]">
              Bank Tenant Monitoring
            </h2>
            <p className="text-sm text-gray-500">Overview of all active banks and tenant health</p>
          </div>
        </div>

        {/* Bank View Component inside Glassmorphism container */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4">
          <BankTenantView />
        </div>
        
      </div>
    </motion.div>
  );
};

export default BankView;