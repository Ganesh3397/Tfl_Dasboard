import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { sidebarNavItems as navItems } from '../../config/navigation/sidebarItems';



const Sidebar = memo(({ activeTab, setActiveTab, isOpen }) => {

  const { addAuditLog } = useAuth();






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

