import React, { useState, useEffect } from 'react';
import { DashboardProvider } from './context/DashboardContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import Header from './components/Header';
import NavigationTabs from './components/NavigationTabs';
import KPICards from './components/KPICards';
import FlowMatrix from './components/FlowMatrix';
import LiveFeed from './components/LiveFeed';
import ExportControls from './components/ExportControls';
import LatencyHeatmap from './components/LatencyHeatmap';
import SLAHeatmap from './components/SLAHeatmap';
import FailureIntelligencePanel from './components/FailureIntelligencePanel';
import NPCIConnectivityMonitor from './components/NPCIConnectivityMonitor';
import BankTenantView from './components/BankTenantView';
import AuditCompliancePanel from './components/AuditCompliancePanel';
import TransactionTracePanel from './components/TransactionTracePanel';
import Login from './components/Login';
import AlertSystem from './components/AlertSystem';

const DashboardContent = ({ activeTab }) => {
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <ErrorBoundary fallbackMessage="Failed to load overview dashboard">
            <div className="flex flex-col gap-4">
              <KPICards />
              <FlowMatrix />
              <SLAHeatmap />
              <LiveFeed />
              <ExportControls />
            </div>
          </ErrorBoundary>
        );
      case 'banl':
      case 'imps':
      case 'upi':
        return (
          <ErrorBoundary fallbackMessage="Failed to load transaction dashboard">
            <div className="flex flex-col gap-4">
              <KPICards />
              <FlowMatrix />
              <SLAHeatmap />
              <LiveFeed />
            </div>
          </ErrorBoundary>
        );
      case 'npci-link':
        return (
          <ErrorBoundary fallbackMessage="Failed to load NPCI connectivity">
            <div className="flex flex-col gap-4">
              <NPCIConnectivityMonitor />
              <KPICards />
              <FlowMatrix />
            </div>
          </ErrorBoundary>
        );
      case 'errors':
        return (
          <ErrorBoundary fallbackMessage="Failed to load error analysis">
            <div className="flex flex-col gap-4">
              <FailureIntelligencePanel />
              <KPICards />
              <LiveFeed />
            </div>
          </ErrorBoundary>
        );
      case 'banks':
        return (
          <ErrorBoundary fallbackMessage="Failed to load bank dashboard">
            <div className="flex flex-col gap-4">
              <BankTenantView />
              <KPICards />
              <FlowMatrix />
            </div>
          </ErrorBoundary>
        );
      case 'trace':
        return (
          <ErrorBoundary fallbackMessage="Failed to load transaction trace">
            <div className="flex flex-col gap-4">
              <TransactionTracePanel />
              <LiveFeed />
            </div>
          </ErrorBoundary>
        );
      case 'logs':
        return (
          <ErrorBoundary fallbackMessage="Failed to load logs">
            <div className="flex flex-col gap-4">
              <LiveFeed />
            </div>
          </ErrorBoundary>
        );
      case 'audit':
        return (
          <ErrorBoundary fallbackMessage="Failed to load audit panel">
            <div className="flex flex-col gap-4">
              <AuditCompliancePanel />
              <LiveFeed />
            </div>
          </ErrorBoundary>
        );
      default:
        return (
          <ErrorBoundary fallbackMessage="Failed to load dashboard">
            <div className="flex flex-col gap-4">
              <KPICards />
              <FlowMatrix />
              <LiveFeed />
            </div>
          </ErrorBoundary>
        );
    }
  };

  return <div className="w-full">{renderTabContent()}</div>;
};

const AuthenticatedApp = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { updateActivity, isAuthenticated } = useAuth();

  useEffect(() => {
    const handleActivity = () => updateActivity();
    
    // Track user activity for session timeout
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keypress', handleActivity);
    window.addEventListener('click', handleActivity);
    window.addEventListener('scroll', handleActivity);
    
    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keypress', handleActivity);
      window.removeEventListener('click', handleActivity);
      window.removeEventListener('scroll', handleActivity);
    };
  }, [updateActivity]);

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <DashboardProvider>
      <div className="flex flex-col w-screen min-h-screen">
        <Header />
        <NavigationTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 px-6 py-4 bg-gray-50 justify-start">
          <DashboardContent activeTab={activeTab} />
        </main>
        <AlertSystem />
      </div>
    </DashboardProvider>
  );
};

function App() {
  return (
    <ErrorBoundary fallbackMessage="Application failed to load">
      <AuthProvider>
        <ErrorBoundary fallbackMessage="Authentication failed">
          <AuthenticatedApp />
        </ErrorBoundary>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
