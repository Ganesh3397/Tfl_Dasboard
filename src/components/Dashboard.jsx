import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from './Layout';
import Sidebar from './Sidebar';
import Header from './Header';
import ExecutiveSummary from './ExecutiveSummary';
import BANL from './BANL';
import FlowMatrix from './FlowMatrix';
import FailureIntelligencePanel from './FailureIntelligencePanel';
import NPCIConnectivityMonitor from './NPCIConnectivityMonitor';
import BankTenantView from './BankTenantView';
import LiveFeed from './LiveFeed';
import AuditCompliancePanel from './AuditCompliancePanel';
import TransactionTracePanel from './TransactionTracePanel';
import GrafanaDashboard from './GrafanaDashboard';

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
      case 'upi':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="min-h-full"
          >
            {/* Full Width Container - Vertical Stack Layout */}
            <div className="w-full mx-auto px-6 lg:px-8 min-h-full flex flex-col space-y-6 pb-10 overflow-y-auto">
              {/* Section 1 - Flow Matrix */}
              <div className="bg-[#f0f9fa] rounded-2xl border border-[#cdeced] p-6 hover:border-[#055b65]/30 transition-all">
                <FlowMatrix type={activeTab} />
              </div>

              {/* Section 2 - Live Transaction Feed (Full Width) */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 min-h-[500px] flex flex-col hover:border-[#055b65]/30 transition-all">
                <LiveFeed transactionType={activeTab} />
              </div>

              {/* Section 3 - Failure Intelligence Panel (Full Width) */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 min-h-[500px] flex flex-col hover:border-[#055b65]/30 transition-all">
                <FailureIntelligencePanel />
              </div>
            </div>
          </motion.div>
        );

      case 'npci-link':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <NPCIConnectivityMonitor />
          </motion.div>
        );

      case 'errors':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <FailureIntelligencePanel />
          </motion.div>
        );

      case 'banks':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <BankTenantView />
          </motion.div>
        );

      case 'logs':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LiveFeed />
          </motion.div>
        );

      case 'audit':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <AuditCompliancePanel />
          </motion.div>
        );

      case 'trace':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <TransactionTracePanel />
          </motion.div>
        );

      case 'grafana':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <GrafanaDashboard />
          </motion.div>
        );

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
          <main className="flex-1 h-full overflow-hidden">
            {renderContent()}
          </main>
        </div>

        {/* Fixed Footer at bottom */}
        <footer className="w-full bg-white text-gray-600 px-4 py-3 shadow-md fixed bottom-0 left-0 right-0 z-40 border-t border-slate-100 flex items-center justify-center">
          <div className="text-xs font-medium">
            © 2026 Trust Fintech Limited
          </div>
        </footer>
      </motion.div>
    </Layout>
  );
};

export default Dashboard;
