import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react'; // Compliance sathi Shield icon
import AuditCompliancePanel from '../ui/AuditCompliancePanel';

/**
 * ComplianceAndAudit Component
 * Fixed: Scrolling wrapper and consistent dashboard header styling
 */
const ComplianceAndAudit = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      // Scrolling handle karnyasathi class
      className="h-full overflow-y-auto"
    >
      {/* Main Wrapper - Alignment ani Spacing sathi */}
      <div className="w-full mx-auto px-6 lg:px-8 h-full flex flex-col space-y-6 pb-10 overflow-y-auto no-scrollbar">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mt-4 mb-2">
          <div className="p-2 bg-indigo-50 rounded-lg">
            <ShieldCheck className="w-8 h-8 text-indigo-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#055b65]">
              Audit & Compliance
            </h2>
            <p className="text-sm text-gray-500">System security audits and regulatory compliance tracking</p>
          </div>
        </div>

        {/* Audit Panel inside Glassmorphism container */}
        <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-4">
          <AuditCompliancePanel />
        </div>
        
      </div>
    </motion.div>
  );
};

export default ComplianceAndAudit;