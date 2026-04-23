import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../layout/Layout';
import Sidebar from '../layout/Sidebar';
import Header from '../layout/Header';
import ExecutiveSummary from './ExecutiveSummary';
import BANL from './BANL';
import IMPSSwitch from './IMPSSwitch';
import UPISwitch from './UPISwitch';
import NPCILink from './NPCILink';
import FailureAnalysis from './FailureAnalysis';
import BankView from './BankView';
import TransactionTrace from './TransactionTrace';
import LiveLogFeed from './LiveLogFeed';
import ComplianceAndAudit from './ComplianceAndAudit';
import TransactionAnalytics from './TransactionAnalytics';

/**
 * Dashboard Component - Full Dashboard Layout
 *
 * Features:
 * - Sidebar navigation with brand area
 * - Unified Layout with global Header and Footer
 * - Content area with smooth transitions
 * - Comprehensive tab-based content rendering
 */
const Dashboard = ({ onViewChange }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  /**
   * Render content based on the active tab
   * Each tab shows different monitoring components
   */
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full overflow-y-auto px-6 lg:px-8 py-6 pt-20 space-y-6"
          >
            <ExecutiveSummary />

            
          </motion.div>
        );

      case 'banl':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full overflow-hidden"
          >
            <BANL />
          </motion.div>
        );

      case 'imps':
        return <IMPSSwitch />;
      case 'upi':
        return <UPISwitch />;

      case 'npci-link':
        return <NPCILink />;

      case 'errors':
        return <FailureAnalysis />;

      case 'banks':
        return <BankView />;

      case 'logs':
        return <LiveLogFeed />;

      case 'audit':
        return <ComplianceAndAudit />;

      case 'trace':
        return <TransactionTrace />;

      case 'analytics':
        return <TransactionAnalytics />;

      case 'grafana':
        return <ComplianceAndAudit />;

      default:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ExecutiveSummary />
          </motion.div>
        );
    }
  };

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="h-screen flex flex-col overflow-hidden bg-[#f8fafc]"
      >
        {/* Fixed Header at top */}
        <Header onMenuToggle={toggleSidebar} isSidebarOpen={isSidebarOpen} />

        <div className="flex flex-1 overflow-hidden">
          {/* Fixed Sidebar on left */}
          <aside 
            className={`hidden md:flex flex-col flex-shrink-0 h-full transition-all duration-300 ${
              isSidebarOpen ? 'w-64' : 'w-20'
            } border-r border-slate-200 bg-white z-40`}
          >
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isOpen={isSidebarOpen} />
          </aside>

          {/* Scrollable Main Content Area */}
          <main className="flex h-full overflow-hidden">
            {renderContent()}
          </main>
        </div>

        {/* Fixed Footer at bottom */}
        <footer className="w-full bg-white text-gray-600 px-4 py-3 shadow-md fixed bottom-0 left-0 right-0 z-40 border-t border-slate-100 flex items-center justify-center">
          <div className="text-xs font-medium">
            © 2026,Trust Fintech Limited
          </div>
        </footer>
      </motion.div>
    </Layout>
  );
};

export default Dashboard;
