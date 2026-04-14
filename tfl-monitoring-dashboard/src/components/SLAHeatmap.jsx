import React, { useState, useEffect } from 'react';
import { useDashboard } from '../context/DashboardContext';

/**
 * SLA Heatmap Component
 * Displays transaction latency distribution across 4 buckets:
 * - <1s (Green - Excellent)
 * - 1-3s (Amber - Good) 
 * - 3-5s (Orange - Warning)
 * - >5s (Red - Critical)
 */
const SLAHeatmap = () => {
  const { heatmap, loading, fetchSLAData } = useDashboard();
  const [selectedCell, setSelectedCell] = useState(null);
  const [timeRange, setTimeRange] = useState('1h');

  // SLA latency buckets configuration
  const latencyBuckets = [
    { 
      id: 'excellent', 
      label: '< 1s', 
      min: 0, 
      max: 1000, 
      color: '#10B981', // Green
      description: 'Excellent Performance'
    },
    { 
      id: 'good', 
      label: '1-3s', 
      min: 1000, 
      max: 3000, 
      color: '#F59E0B', // Amber
      description: 'Good Performance'
    },
    { 
      id: 'warning', 
      label: '3-5s', 
      min: 3000, 
      max: 5000, 
      color: '#F97316', // Orange
      description: 'Performance Warning'
    },
    { 
      id: 'critical', 
      label: '> 5s', 
      min: 5000, 
      max: Infinity, 
      color: '#EF4444', // Red
      description: 'Critical Performance'
    }
  ];

  // Time range options
  const timeRanges = [
    { value: '15m', label: '15 Minutes' },
    { value: '1h', label: '1 Hour' },
    { value: '6h', label: '6 Hours' },
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' }
  ];

  // Generate mock heatmap data based on SLA buckets
  const generateHeatmapData = () => {
    const rows = 4;
    const cols = 4;
    const data = [];

    for (let i = 0; i < rows; i++) {
      const row = [];
      for (let j = 0; j < cols; j++) {
        // Simulate realistic latency distribution
        const rand = Math.random();
        let latency, status;
        
        if (rand < 0.7) { // 70% excellent
          latency = Math.random() * 1000;
          status = 'excellent';
        } else if (rand < 0.9) { // 20% good
          latency = 1000 + Math.random() * 2000;
          status = 'good';
        } else if (rand < 0.97) { // 7% warning
          latency = 3000 + Math.random() * 2000;
          status = 'warning';
        } else { // 3% critical
          latency = 5000 + Math.random() * 5000;
          status = 'critical';
        }

        row.push({
          id: `cell-${i}-${j}`,
          latency: Math.round(latency),
          status,
          transactionCount: Math.floor(Math.random() * 1000) + 100,
          errorRate: Math.random() * 5,
          timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString()
        });
      }
      data.push(row);
    }
    return data;
  };

  const [heatmapData, setHeatmapData] = useState(generateHeatmapData());

  // Refresh data
  useEffect(() => {
    const refreshData = () => {
      setHeatmapData(generateHeatmapData());
    };

    // Initial load
    refreshData();

    // Set up refresh interval (every 30 seconds)
    const interval = setInterval(refreshData, 30000);

    return () => clearInterval(interval);
  }, [timeRange]);

  // Get bucket color based on latency
  const getBucketColor = (latency) => {
    const bucket = latencyBuckets.find(b => latency >= b.min && latency < b.max);
    return bucket ? bucket.color : '#EF4444';
  };

  // Get bucket info
  const getBucketInfo = (latency) => {
    return latencyBuckets.find(b => latency >= b.min && latency < b.max) || latencyBuckets[3];
  };

  // Calculate statistics
  const calculateStats = () => {
    const flatData = heatmapData.flat();
    const total = flatData.length;
    
    return latencyBuckets.map(bucket => {
      const count = flatData.filter(cell => cell.status === bucket.id).length;
      const percentage = total > 0 ? (count / total) * 100 : 0;
      
      return {
        ...bucket,
        count,
        percentage: percentage.toFixed(1),
        avgLatency: flatData
          .filter(cell => cell.status === bucket.id)
          .reduce((sum, cell) => sum + cell.latency, 0) / count || 0
      };
    });
  };

  const stats = calculateStats();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">SLA Performance Heatmap</h3>
          <p className="text-sm text-gray-600">Transaction latency distribution across service nodes</p>
        </div>
        
        {/* Time Range Selector */}
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-gray-700">Time Range:</label>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {timeRanges.map(range => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Legend */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Latency Buckets:</span>
          <div className="flex space-x-4">
            {latencyBuckets.map(bucket => (
              <div key={bucket.id} className="flex items-center space-x-2">
                <div 
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: bucket.color }}
                />
                <span className="text-xs text-gray-600">{bucket.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="mb-6">
        <div className="grid grid-cols-4 gap-2">
          {heatmapData.map((row, rowIndex) => (
            row.map((cell, colIndex) => (
              <div
                key={cell.id}
                className="relative group cursor-pointer border border-gray-200 rounded-lg p-3 transition-all hover:shadow-md"
                style={{ 
                  backgroundColor: `${getBucketColor(cell.latency)}20`,
                  borderLeftColor: getBucketColor(cell.latency),
                  borderLeftWidth: '4px'
                }}
                onClick={() => setSelectedCell(cell)}
              >
                <div className="text-xs font-medium text-gray-900">
                  {cell.latency}ms
                </div>
                <div className="text-xs text-gray-600">
                  {cell.transactionCount} txns
                </div>
                
                {/* Hover tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  <div>Latency: {cell.latency}ms</div>
                  <div>Status: {getBucketInfo(cell.latency).description}</div>
                  <div>Transactions: {cell.transactionCount}</div>
                  <div>Error Rate: {cell.errorRate.toFixed(2)}%</div>
                </div>
              </div>
            ))
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map(stat => (
          <div key={stat.id} className="text-center p-3 bg-gray-50 rounded-lg">
            <div 
              className="w-3 h-3 rounded-full mx-auto mb-2"
              style={{ backgroundColor: stat.color }}
            />
            <div className="text-lg font-semibold text-gray-900">
              {stat.percentage}%
            </div>
            <div className="text-xs text-gray-600">{stat.label}</div>
            <div className="text-xs text-gray-500">
              Avg: {Math.round(stat.avgLatency)}ms
            </div>
          </div>
        ))}
      </div>

      {/* Selected Cell Details */}
      {selectedCell && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-sm font-semibold text-blue-900">Cell Details</h4>
              <div className="mt-2 text-sm text-blue-800">
                <div>Latency: {selectedCell.latency}ms</div>
                <div>Status: {getBucketInfo(selectedCell.latency).description}</div>
                <div>Transaction Count: {selectedCell.transactionCount}</div>
                <div>Error Rate: {selectedCell.errorRate.toFixed(2)}%</div>
                <div>Last Updated: {new Date(selectedCell.timestamp).toLocaleTimeString()}</div>
              </div>
            </div>
            <button
              onClick={() => setSelectedCell(null)}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* SLA Compliance Summary */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="text-sm font-semibold text-gray-900 mb-2">SLA Compliance Summary</h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Overall SLA Compliance:</span>
            <span className="ml-2 font-medium text-green-600">
              {(parseFloat(stats[0].percentage) + parseFloat(stats[1].percentage)).toFixed(1)}%
            </span>
          </div>
          <div>
            <span className="text-gray-600">Critical Issues:</span>
            <span className="ml-2 font-medium text-red-600">
              {stats[3].count} nodes
            </span>
          </div>
          <div>
            <span className="text-gray-600">Average Latency:</span>
            <span className="ml-2 font-medium text-gray-900">
              {Math.round(
                stats.reduce((sum, stat) => sum + (stat.avgLatency * stat.count), 0) /
                stats.reduce((sum, stat) => sum + stat.count, 0)
              )}ms
            </span>
          </div>
          <div>
            <span className="text-gray-600">Performance Trend:</span>
            <span className="ml-2 font-medium text-green-600">↑ Improving</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SLAHeatmap;
