import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wifi, WifiOff, AlertTriangle, CheckCircle, Clock, Activity, Shield, Server } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';

const ConnectivityCard = ({ title, status, value, unit, icon: Icon, color, lastUpdate }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'UP':
      case 'OK':
      case 'CONNECTED':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'DOWN':
      case 'FAIL':
      case 'DISCONNECTED':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'WARNING':
      case 'DEGRADED':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getIconColor = (status) => {
    switch (status) {
      case 'UP':
      case 'OK':
      case 'CONNECTED':
        return 'text-green-600';
      case 'DOWN':
      case 'FAIL':
      case 'DISCONNECTED':
        return 'text-red-600';
      case 'WARNING':
      case 'DEGRADED':
        return 'text-yellow-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <motion.div 
      className={`bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition-all ${getStatusColor(status)}`}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${color}`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-800">{title}</h4>
            <p className="text-xs text-gray-500">Last updated: {lastUpdate}</p>
          </div>
        </div>
        <div className={`flex items-center space-x-1 ${getIconColor(status)}`}>
          {status === 'UP' || status === 'OK' || status === 'CONNECTED' ? (
            <CheckCircle className="w-4 h-4" />
          ) : status === 'DOWN' || status === 'FAIL' || status === 'DISCONNECTED' ? (
            <WifiOff className="w-4 h-4" />
          ) : (
            <AlertTriangle className="w-4 h-4" />
          )}
          <span className="text-xs font-medium">{status}</span>
        </div>
      </div>
      
      <div className="text-2xl font-bold text-gray-900">
        {value}
        {unit && <span className="text-lg font-normal ml-1">{unit}</span>}
      </div>
    </motion.div>
  );
};

const AlertTrigger = ({ condition, trigger, action, severity }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <motion.div 
      className={`border rounded-lg p-3 ${getSeverityColor(severity)}`}
      whileHover={{ scale: 1.01 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="text-sm font-medium text-gray-800">{condition}</div>
          <div className="text-xs text-gray-600 mt-1">Trigger: {trigger}</div>
        </div>
        <div className="text-xs font-medium text-gray-700">{action}</div>
      </div>
    </motion.div>
  );
};

const NPCIConnectivityMonitor = () => {
  const { npciConnectivity, loading, fetchNPCIConnectivity } = useDashboard();
  
  // Use dashboard context data or fallback to local state
  const connectivityData = npciConnectivity.socket || npciConnectivity.tlsHandshake || {
    socket: { status: 'UP', lastUpdate: '2 sec ago' },
    tlsHandshake: { status: 'OK', lastUpdate: '1 min ago' },
    lastHeartbeat: { timestamp: new Date(), status: 'ACTIVE' },
    packetLoss: { value: 0.02, unit: '%', status: 'OK' },
    rtt: { value: 45, unit: 'ms', status: 'OK' }
  };

  const [alerts] = useState([
    { condition: 'Link Down > 10 sec', trigger: 'NPCI Link Down', action: 'SMS + Call + Email', severity: 'critical' },
    { condition: 'Heartbeat Miss > 3 cycles', trigger: 'No Heartbeat', action: 'Email', severity: 'high' },
    { condition: 'RTT > SLA', trigger: 'High Latency', action: 'Dashboard', severity: 'medium' },
    { condition: 'Packet Loss > 1%', trigger: 'Network Issues', action: 'Log', severity: 'low' }
  ]);

  // Fetch data on component mount
  useEffect(() => {
    if (fetchNPCIConnectivity) {
      fetchNPCIConnectivity();
    }
  }, [fetchNPCIConnectivity]);

  // Simulate real-time updates for demo purposes
  useEffect(() => {
    const interval = setInterval(() => {
      // This would be replaced by actual dashboard context updates
      if (fetchNPCIConnectivity) {
        fetchNPCIConnectivity();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [fetchNPCIConnectivity]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
            <Wifi className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">NPCI Connectivity Monitor</h2>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Real-time Link Health</span>
        </div>
      </div>

      {/* Connectivity Parameters */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-800">Connection Parameters</h3>
          {loading.npciConnectivity && (
            <div className="flex items-center space-x-2 text-sm text-blue-600">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span>Updating...</span>
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <ConnectivityCard
            title="Socket Status"
            status={connectivityData.socket?.status || 'UP'}
            value={connectivityData.socket?.status || 'UP'}
            icon={Server}
            color="bg-blue-600"
            lastUpdate={connectivityData.socket?.lastUpdate || '2 sec ago'}
          />
          <ConnectivityCard
            title="TLS Handshake"
            status={connectivityData.tlsHandshake?.status || 'OK'}
            value={connectivityData.tlsHandshake?.status || 'OK'}
            icon={Shield}
            color="bg-green-600"
            lastUpdate={connectivityData.tlsHandshake?.lastUpdate || '1 min ago'}
          />
          <ConnectivityCard
            title="Last Heartbeat"
            status={connectivityData.lastHeartbeat?.status || 'ACTIVE'}
            value={connectivityData.lastHeartbeat?.timestamp ? 
              new Date(connectivityData.lastHeartbeat.timestamp).toLocaleTimeString() : 
              new Date().toLocaleTimeString()}
            icon={Clock}
            color="bg-purple-600"
            lastUpdate={connectivityData.lastHeartbeat?.lastUpdate || 'Just now'}
          />
          <ConnectivityCard
            title="Packet Loss"
            status={connectivityData.packetLoss?.value > 1 ? 'WARNING' : 'OK'}
            value={(connectivityData.packetLoss?.value || 0.02).toFixed(2)}
            unit={connectivityData.packetLoss?.unit || '%'}
            icon={Activity}
            color="bg-orange-600"
            lastUpdate={connectivityData.packetLoss?.lastUpdate || '2 sec ago'}
          />
          <ConnectivityCard
            title="Round Trip Time"
            status={connectivityData.rtt?.value > 100 ? 'WARNING' : 'OK'}
            value={connectivityData.rtt?.value || 45}
            unit={connectivityData.rtt?.unit || 'ms'}
            icon={Clock}
            color="bg-yellow-600"
            lastUpdate={connectivityData.rtt?.lastUpdate || '2 sec ago'}
          />
        </div>
      </div>

      {/* Detailed Connection Status */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Detailed Connection Status</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Socket Connection</span>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  connectivityData.socket?.status === 'UP' ? 'bg-green-500' : 'bg-red-500'
                }`}></div>
                <span className="text-sm font-medium text-gray-900">
                  {connectivityData.socket?.status || 'UP'}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">TLS Handshake</span>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  connectivityData.tlsHandshake?.status === 'OK' ? 'bg-green-500' : 'bg-red-500'
                }`}></div>
                <span className="text-sm font-medium text-gray-900">
                  {connectivityData.tlsHandshake?.status || 'OK'}
                </span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Connection Type</span>
              <span className="text-sm font-medium text-gray-900">Secure WebSocket</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Protocol Version</span>
              <span className="text-sm font-medium text-gray-900">TLS 1.3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Triggers */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-800">Alert Configuration</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alerts.map((alert, index) => (
            <motion.div
              key={alert.condition}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <AlertTrigger {...alert} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Connection Status Legend */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Connection Status Guide</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-gray-600">Healthy - All systems operational</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-gray-600">Warning - Performance degraded</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-gray-600">High - SLA at risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-gray-600">Critical - Immediate action required</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NPCIConnectivityMonitor;
