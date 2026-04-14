import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';

const LiveFeed = () => {
  const { liveFeed, isLive, setIsLive } = useDashboard();

  const maskRRN = (rrn) => {
    if (!rrn || rrn.length < 8) return rrn;
    return rrn.substring(0, 4) + 'XXXX' + rrn.substring(rrn.length - 4);
  };

  const maskAccount = (account) => {
    if (!account || account.length < 8) return account;
    return account.substring(0, 2) + 'XXXXXX' + account.substring(account.length - 2);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SUCCESS': return 'text-status-success bg-green-50';
      case 'PENDING': return 'text-status-pending bg-blue-50';
      case 'TIMEOUT': return 'text-status-timeout bg-orange-50';
      case 'FAILURE': return 'text-status-failure bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getLatencyColor = (latency) => {
    if (latency <= 100) return 'text-status-success';
    if (latency <= 200) return 'text-status-pending';
    if (latency <= 300) return 'text-status-timeout';
    return 'text-status-failure';
  };

  return (
    <motion.div 
      className="w-full bg-white rounded-lg shadow-sm border border-gray-200 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">📊</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Live Transaction Feed</h2>
          <motion.div 
            className="flex items-center space-x-2"
            animate={{ opacity: isLive ? [1, 0.5, 1] : 1 }}
            transition={{ duration: 1, repeat: isLive ? Infinity : 0 }}
          >
            <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-status-success' : 'bg-gray-400'}`}></div>
            <span className="text-sm text-gray-600">{isLive ? 'Live' : 'Paused'}</span>
          </motion.div>
        </div>
        <motion.button
          onClick={() => setIsLive(!isLive)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            isLive 
              ? 'bg-red-600 hover:bg-red-700 text-white' 
              : 'bg-status-success hover:bg-green-600 text-white'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isLive ? 'Pause' : 'Resume'}
        </motion.button>
      </div>

      <div className="overflow-x-auto">
        <div className="max-h-96 overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-gray-700 font-medium">Time</th>
                <th className="px-4 py-3 text-left text-gray-700 font-medium">Type</th>
                <th className="px-4 py-3 text-left text-gray-700 font-medium">RRN</th>
                <th className="px-4 py-3 text-left text-gray-700 font-medium">From</th>
                <th className="px-4 py-3 text-left text-gray-700 font-medium">To</th>
                <th className="px-4 py-3 text-left text-gray-700 font-medium">Amount</th>
                <th className="px-4 py-3 text-left text-gray-700 font-medium">Latency</th>
                <th className="px-4 py-3 text-left text-gray-700 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {liveFeed.map((txn, index) => (
                <motion.tr 
                  key={txn.id} 
                  className={`hover:bg-gray-50 transition-colors ${
                    index === 0 ? 'bg-blue-50' : ''
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                >
                  <td className="px-4 py-3 text-gray-600">
                    {new Date(txn.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                      {txn.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600 font-mono text-xs">
                    {maskRRN(txn.rrn)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-gray-600">
                      <div className="text-xs">{txn.fromBank}</div>
                      <div className="font-mono text-xs">{maskAccount(txn.fromAccount)}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-gray-600">
                      <div className="text-xs">{txn.toBank}</div>
                      <div className="font-mono text-xs">{maskAccount(txn.toAccount)}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-900 font-medium">
                    ₹{parseFloat(txn.amount).toLocaleString('en-IN', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`font-medium ${getLatencyColor(txn.latency)}`}>
                      {txn.latency}ms
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(txn.status)}`}>
                      {txn.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
        <div>Showing {liveFeed.length} transactions</div>
        <div>Updates every 1 second</div>
      </div>
    </motion.div>
  );
};

export default LiveFeed;
