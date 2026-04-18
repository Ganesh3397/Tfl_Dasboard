import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Building2, 
  Banknote, 
  Smartphone, 
  Satellite, 
  AlertTriangle, 
  Landmark, 
  Search, 
  FileText, 
  ShieldCheck
} from 'lucide-react';

const NavigationTabs = ({ activeTab, setActiveTab }) => {
  const { addAuditLog } = useAuth();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'banl', label: 'BANL', icon: Building2 },
    { id: 'imps', label: 'IMPS', icon: Banknote },
    { id: 'upi', label: 'UPI', icon: Smartphone },
    { id: 'npci-link', label: 'NPCI Link', icon: Satellite },
    { id: 'errors', label: 'Failure Intel', icon: AlertTriangle },
    { id: 'banks', label: 'Bank View', icon: Landmark },
    { id: 'trace', label: 'Transaction Trace', icon: Search },
    { id: 'logs', label: 'Logs', icon: FileText },
    { id: 'audit', label: 'Audit', icon: ShieldCheck }
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    addAuditLog('TAB_SWITCH', tabId);
  };

  return (
    <div className="backdrop-blur-xl bg-white/[0.02] border-b border-white/10">
      <div className="px-4">
        <nav className="flex flex-wrap gap-1 py-2">
          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <motion.button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 300,
                  damping: 24,
                  delay: index * 0.02 
                }}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className={`relative py-2 px-3 font-medium text-xs whitespace-nowrap flex items-center gap-1.5 transition-all duration-300 rounded-lg ${
                  isActive
                    ? 'text-blue-400'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {/* Glass Background for Active Tab */}
                {isActive && (
                  <motion.div
                    layoutId="glassTabBg"
                    className="absolute inset-0 bg-gradient-to-b from-white/10 to-white/5 rounded-lg border border-white/10"
                    initial={false}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                
                {/* Icon */}
                <Icon 
                  className={`w-3.5 h-3.5 relative z-10 transition-all duration-300 ${
                    isActive ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]' : ''
                  }`} 
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
                
                {/* Label */}
                <span className={`relative z-10 ${isActive ? 'font-semibold' : ''}`}>
                  {tab.label}
                </span>
                
                {/* Glowing Underline for Active Tab */}
                {isActive && (
                  <motion.div
                    layoutId="glowingUnderline"
                    className="absolute -bottom-0.5 left-1 right-1 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent rounded-full"
                    style={{
                      boxShadow: '0 0 10px rgba(59, 130, 246, 0.8), 0 0 20px rgba(59, 130, 246, 0.4)'
                    }}
                    initial={false}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                
                {/* Hover Background */}
                {!isActive && (
                  <div className="absolute inset-0 bg-white/[0.03] rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300" />
                )}
              </motion.button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default NavigationTabs;
