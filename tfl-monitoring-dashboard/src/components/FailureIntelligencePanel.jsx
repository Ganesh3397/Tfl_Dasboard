import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, Activity, AlertCircle } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';

const ErrorCategoryCard = ({ category, count, percentage, color, icon: Icon }) => (
  <motion.div 
    className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
    whileHover={{ scale: 1.02 }}
  >
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-800">{category}</h4>
          <p className="text-xs text-gray-500">{percentage}% of total failures</p>
        </div>
      </div>
    </div>
    <div className="text-2xl font-bold text-gray-900">{count.toLocaleString()}</div>
  </motion.div>
);

const FailureCodeRow = ({ code, meaning, occurrence, source, severity }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.tr 
      className="hover:bg-gray-50 transition-colors"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <td className="px-4 py-3">
        <span className="font-mono text-sm font-medium text-gray-900">{code}</span>
      </td>
      <td className="px-4 py-3 text-sm text-gray-700">{meaning}</td>
      <td className="px-4 py-3">
        <span className="font-semibold text-gray-900">{occurrence.toLocaleString()}</span>
      </td>
      <td className="px-4 py-3">
        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
          {source}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(severity)}`}>
          {severity}
        </span>
      </td>
    </motion.tr>
  );
};

const FailureIntelligencePanel = () => {
  const { failureIntelligence } = useDashboard();

  // Mock data - replace with actual context data
  const errorCategories = [
    { category: 'Network Failure', count: 1247, percentage: 35.2, color: 'bg-red-500', icon: AlertTriangle },
    { category: 'NPCI Reject', count: 892, percentage: 25.2, color: 'bg-orange-500', icon: AlertCircle },
    { category: 'Validation Error', count: 756, percentage: 21.4, color: 'bg-yellow-500', icon: Activity },
    { category: 'Duplicate Txn', count: 445, percentage: 12.6, color: 'bg-blue-500', icon: TrendingUp },
    { category: 'Timeout', count: 198, percentage: 5.6, color: 'bg-purple-500', icon: AlertTriangle }
  ];

  const topFailureCodes = [
    { code: 'NPCI001', meaning: 'Invalid Account Number', occurrence: 456, source: 'NPCI', severity: 'critical' },
    { code: 'NET001', meaning: 'Network Timeout', occurrence: 342, source: 'Network', severity: 'high' },
    { code: 'VAL001', meaning: 'Insufficient Balance', occurrence: 298, source: 'Host', severity: 'medium' },
    { code: 'DUP001', meaning: 'Duplicate Transaction', occurrence: 187, source: 'TFL', severity: 'medium' },
    { code: 'NPCI002', meaning: 'Invalid IFSC', occurrence: 156, source: 'NPCI', severity: 'critical' },
    { code: 'NET002', meaning: 'Connection Refused', occurrence: 134, source: 'Network', severity: 'high' },
    { code: 'VAL002', meaning: 'Invalid Amount', occurrence: 98, source: 'Host', severity: 'medium' },
    { code: 'SYS001', meaning: 'System Error', occurrence: 76, source: 'TFL', severity: 'high' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Failure Intelligence Panel</h2>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span>Real-time Failure Analysis</span>
        </div>
      </div>

      {/* Error Category Distribution */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-800">Error Category Distribution</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {errorCategories.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <ErrorCategoryCard {...category} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Top Failure Codes */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-800">Top Failure Codes</h3>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-700 font-medium">Error Code</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-medium">Meaning</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-medium">Occurrences</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-medium">Source</th>
                  <th className="px-4 py-3 text-left text-gray-700 font-medium">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topFailureCodes.map((failureCode, index) => (
                  <FailureCodeRow key={failureCode.code} {...failureCode} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Failure Trends */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Failure Analysis Summary</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-gray-600">Critical failures require immediate attention</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="text-gray-600">High priority failures affect SLA</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-gray-600">Medium failures need monitoring</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FailureIntelligencePanel;
