import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import ExecutiveIcon from '../assets/Images/Bar chart in minimalist frame.png';



const Sidebar = memo(({ activeTab, setActiveTab, isOpen }) => {

  const { addAuditLog } = useAuth();



  const navItems = [
    { id: 'overview', label: 'Executive Summary', iconUrl: ExecutiveIcon,  },
    { id: 'banl', label: 'BANL Switch', iconUrl: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bank/3D/bank_3d.png' },
    { id: 'imps', label: 'IMPS Switch', iconUrl: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Money%20with%20wings/3D/money_with_wings_3d.png' },
    { id: 'upi', label: 'UPI Switch', iconUrl: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Mobile%20phone/3D/mobile_phone_3d.png' },
    { id: 'npci-link', label: 'NPCI Link', iconUrl: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Satellite%20antenna/3D/satellite_antenna_3d.png' },
    { id: 'errors', label: 'Failure Analysis', iconUrl: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Warning/3D/warning_3d.png' },
    { id: 'banks', label: 'Bank View', iconUrl: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Classical%20building/3D/classical_building_3d.png' },
    { id: 'trace', label: 'Transaction Trace', iconUrl: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Magnifying%20glass%20tilted%20left/3D/magnifying_glass_tilted_left_3d.png' },
    { id: 'logs', label: 'Live Log Feed', iconUrl: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20with%20curl/3D/page_with_curl_3d.png' },
    { id: 'audit', label: 'Compliance & Audit', iconUrl: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Shield/3D/shield_3d.png' },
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

                className={`w-full flex items-center gap-4 rounded-xl transition-all duration-300 group relative overflow-hidden ${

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

                  className={`relative z-10 rounded-lg flex items-center justify-center bg-transparent transition-all duration-300 ${
                    isOpen ? 'w-9 h-9' : 'w-10 h-10'
                  }`}

                >

                  <img 
                    src={item.iconUrl} 
                    alt={item.label} 
                    className="w-9 h-9 object-contain transition-all duration-300"
                  />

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

