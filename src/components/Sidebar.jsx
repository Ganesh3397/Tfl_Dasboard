import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import ExecutiveIcon from '../assets/Images/Bar chart in minimalist frame.png';
import BanlIcon from '../assets/Images/BANL_Swich.png';



const Sidebar = memo(({ activeTab, setActiveTab, isOpen }) => {

  const { addAuditLog } = useAuth();



  const navItems = [
    { id: 'overview', label: 'Executive Summary', iconUrl: ExecutiveIcon,  },
    { id: 'banl', label: 'BANL Switch', iconUrl: BanlIcon, isLargeIcon: true },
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

    <nav className={`flex-1 overflow-y-auto no-scrollbar bg-white border-r border-slate-200 transition-all duration-300 ${isOpen ? '' : 'px-1'}`}>

      {/* Navigation Menu */}

      <ul className={`fixed top-20 left-0 right-0 space-y-1 pb-4 px-4 pt-4 bg-white border-r border-slate-200 ${isOpen ? 'w-64' : 'w-20'}`}>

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

                className={`w-full flex items-center justify-start ${isOpen ? 'gap-3' : 'gap-[2px]'} rounded-lg transition-colors duration-200 ${

                  isOpen ? 'px-3 py-1.5' : 'px-1 py-1.5 justify-center'

                } ${

                  isActive

                    ? 'bg-slate-100 text-slate-900'

                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'

                }`}

              >


                

                {/* Icon Container - Minimal width */}
                <div className="w-7 h-7 flex items-center justify-center flex-shrink-0">
                  <img
                    src={item.iconUrl}
                    alt={item.label}
                    className={`object-contain transition-all duration-300 ${
                      item.isLargeIcon ? 'w-6 h-6' : 'w-5 h-5'
                    }`}
                  />
                </div>

                

                {/* Label - Only show when open */}

                {isOpen && (

                  <div className="relative z-10 flex flex-col items-start">

                    <span className={`text-sm font-semibold transition-colors ${

                      isActive ? 'text-slate-900' : 'text-slate-700 group-hover:text-slate-900'

                    }`}>

                      {item.label}

                    </span>

                    <span className={`text-xs transition-colors ${

                      isActive ? 'text-slate-500' : 'text-slate-500 group-hover:text-slate-600'

                    }`}>

                      {item.description}

                    </span>

                  </div>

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

