import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TransactionAnalyticsChart from '../charts/TransactionAnalyticsChart';
import TransactionVelocityChart from '../charts/TransactionVelocityChart';
import analyticsService from '../../services/analyticsService';

const TransactionAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [velocityData, setVelocityData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBank, setSelectedBank] = useState('ALL');

  // Bank options for dropdown
  const banks = [
    { code: 'ALL', name: 'All Banks' },
    { code: 'ANR', name: 'Anuradha Co-Operative Bank' },
    { code: 'HDFC', name: 'HDFC Bank Ltd' },
    { code: 'ICICI', name: 'ICICI Bank Ltd' },
    { code: 'SBI', name: 'State Bank of India' },
    { code: 'PNB', name: 'Punjab National Bank' },
    { code: 'BOI', name: 'Bank of India' },
    { code: 'AXIS', name: 'Axis Bank Ltd' },
    { code: 'KOTAK', name: 'Kotak Mahindra Bank' }
  ];

  // Fetch analytics data
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      setIsLoading(true);
      try {
        // Fetch transaction analytics Ganesh  data
        const analyticsResult = await analyticsService.getTransactionAnalytics({
          bankCode: selectedBank,
          dateRange: 'today'
        });

        // Fetch velocity data (using mock data for now)
        const velocityResult = {
          successRate: 75,
          failureRate: 25,
          avgResponse: 200,
          currentTPS: 100
        };

        if (analyticsResult.success) {
          setAnalyticsData(analyticsResult.data);
        } else {
          // Fallback to default data
          setAnalyticsData({
            totalTxn: 750000,
            totalSuccessTxn: 100000,
            totalFailureTxn: 50000,
            activeBanks: 14
          });
        }

        setVelocityData(velocityResult);
      } catch (error) {
        console.error('Error fetching analytics data:', error);
        // Set fallback data
        setAnalyticsData({
          totalTxn: 750000,
          totalSuccessTxn: 100000,
          totalFailureTxn: 50000,
          activeBanks: 14
        });
        setVelocityData({
          successRate: 75,
          failureRate: 25,
          avgResponse: 200,
          currentTPS: 100
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalyticsData();
  }, [selectedBank]);

  const handleBankChange = (e) => {
    setSelectedBank(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md">
              Generate Graph
            </button>
            <p className="text-gray-600 mt-2">Real-time transaction monitoring and performance metrics</p>
          </div>
          
          {/* Bank Selector */}
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-gray-700">Bank:</label>
            <select
              value={selectedBank}
              onChange={handleBankChange}
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {banks.map(bank => (
                <option key={bank.code} value={bank.code}>
                  {bank.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Generate Graph - Executive Summary Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <TransactionAnalyticsChart 
            data={analyticsData}
            isLoading={isLoading}
          />
        </motion.div>

        {/* Transaction Velocity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <TransactionVelocityChart 
            data={velocityData}
            isLoading={isLoading}
          />
        </motion.div>
      </div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="text-sm text-gray-600 mb-1">Total Transactions</div>
          <div className="text-2xl font-bold text-blue-600">
            {analyticsData?.totalTxn?.toLocaleString() || '750,000'}
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="text-sm text-gray-600 mb-1">Success Rate</div>
          <div className="text-2xl font-bold text-green-600">
            {velocityData?.successRate || '75'}%
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="text-sm text-gray-600 mb-1">Avg Response</div>
          <div className="text-2xl font-bold text-amber-600">
            {velocityData?.avgResponse || '200'}ms
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="text-sm text-gray-600 mb-1">Active Banks</div>
          <div className="text-2xl font-bold text-purple-600">
            {analyticsData?.activeBanks || '14'}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TransactionAnalytics;
