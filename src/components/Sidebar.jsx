import React, { memo } from 'react';

import { motion } from 'framer-motion';

import { useAuth } from '../context/AuthContext';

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



const Sidebar = memo(({ activeTab, setActiveTab, isOpen }) => {

  const { addAuditLog } = useAuth();



  const navItems = [

    { id: 'overview', label: 'Executive Summary', icon: LayoutDashboard, description: 'Executive Summary' },

    { id: 'banl', label: 'BANL Switch', icon: Building2,  },

    { id: 'imps', label: 'IMPS Switch', icon: Banknote, },

    { id: 'upi', label: 'UPI Switch', icon: Smartphone, },

    { id: 'npci-link', label: 'NPCI Link', icon: Satellite,  },

    { id: 'errors', label: 'Failure Analysis', icon: AlertTriangle, },

    { id: 'banks', label: 'Bank View', icon: Landmark, },  

    { id: 'trace', label: 'Transaction Trace', icon: Search, },

    { id: 'logs', label: 'Live Log Feed', icon: FileText, },

    { id: 'audit', label: 'Compliance & Audit', icon: ShieldCheck,  },

  ];



  const handleTabChange = (tabId) => {

    setActiveTab(tabId);

    // Safely call addAuditLog if it exists

    if (typeof addAuditLog === 'function') {

      addAuditLog('TAB_SWITCH', tabId);

    }

  };



  return (

    <nav className={`flex-1 overflow-y-auto no-scrollbar bg-white border-r border-slate-100 transition-all duration-300 ${isOpen ? '' : 'px-1'}`}>

      {/* Navigation Menu */}

      <ul className={`space-y-1 pb-4 ${isOpen ? 'px-3 pt-4' : 'px-1 pt-2'}`}>

        {navItems.map((item, index) => {

          const Icon = item.icon;

          const isActive = activeTab === item.id;

          

          return (

            <motion.li 

              key={item.id}

              initial={{ opacity: 0, x: -20 }}

              animate={{ opacity: 1, x: 0 }}

              transition={{ 

                type: "spring",

                stiffness: 300,

                damping: 24,

                delay: index * 0.05 

              }}

            >

              <motion.button

                onClick={() => handleTabChange(item.id)}

                whileHover={{ x: isOpen ? 4 : 0 }}

                whileTap={{ scale: 0.98 }}

                className={`w-full flex items-center gap-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${

                  isOpen ? 'px-4 py-3' : 'px-2 py-3 justify-center'

                } ${

                  isActive

                    ? 'text-[#055b65] bg-[#f0f9fa] border-l-2 border-[#055b65]'

                    : 'text-slate-600 hover:text-[#0a2533] hover:bg-slate-50'

                }`}

              >

                {/* Active Background */}

                {isActive && (

                  <motion.div

                    layoutId="sidebarActivePill"

                    className="absolute inset-0 bg-[#f0f9fa] rounded-xl"

                    initial={false}

                    transition={{ 

                      type: "spring", 

                      stiffness: 400, 

                      damping: 30 

                    }}

                  />

                )}

                

                {/* Hover Background */}

                {!isActive && (

                  <div className="absolute inset-0 bg-slate-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                )}

                

                {/* Icon Container */}

                <motion.div

                  animate={isActive ? { scale: 1.1 } : { scale: 1 }}

                  transition={{ type: "spring", stiffness: 400, damping: 17 }}

                  className={`relative z-10 rounded-lg flex items-center justify-center transition-all duration-300 ${

                    isOpen ? 'w-9 h-9' : 'w-10 h-10'

                  } ${

                    isActive 

                      ? 'bg-[#055b65] text-white' 

                      : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200 group-hover:text-[#0a2533]'

                  }`}

                >

                  <Icon className={`${isOpen ? 'w-5 h-5' : 'w-6 h-6'}`} strokeWidth={isActive ? 2.5 : 2} />

                </motion.div>

                

                {/* Label - Only show when open */}

                {isOpen && (

                  <div className="relative z-10 flex flex-col items-start">

                    <span className={`text-sm font-medium transition-colors ${

                      isActive ? 'text-[#055b65]' : 'text-[#0a2533] group-hover:text-[#0a2533]'

                    }`}>

                      {item.label}

                    </span>

                    <span className={`text-xs transition-colors ${

                      isActive ? 'text-[#055b65]/70' : 'text-slate-400 group-hover:text-slate-500'

                    }`}>

                      {item.description}

                    </span>

                  </div>

                )}



                {/* Active Indicator - Left Teal Border */}

                {isActive && (

                  <motion.div

                    layoutId="sidebarActiveIndicator"

                    className={`absolute left-0 top-1/2 -translate-y-1/2 bg-[#055b65] rounded-r-full ${

                      isOpen ? 'w-1 h-6' : 'w-0.5 h-8'

                    }`}

                    initial={false}

                    transition={{ type: "spring", stiffness: 400, damping: 30 }}

                  />

                )}

              </motion.button>

            </motion.li>

          );

        })}

      </ul>

    </nav>

  );

});



export default Sidebar;

