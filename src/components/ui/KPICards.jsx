import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Activity, Clock, AlertTriangle, Wifi } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { useAutoRefresh } from '../../hooks/useAutoRefresh';

const KPICard = memo(({ title, value, unit, threshold, icon: Icon, color, change, trend }) => {
  const getThresholdColor = (value, threshold) => {
    if (!threshold) return 'text-slate-500';
    
    if (threshold.type === 'min') {
      return value >= threshold.value ? 'text-[#055b65]' : 'text-red-600';
    } else {
      return value <= threshold.value ? 'text-[#055b65]' : 'text-red-600';
    }
  };

  const getThresholdBg = (value, threshold) => {
    if (!threshold) return 'bg-[#f0f9fa]';
    
    if (threshold.type === 'min') {
      return value >= threshold.value ? 'bg-[#055b65]/10' : 'bg-red-50';
    } else {
      return value <= threshold.value ? 'bg-[#055b65]/10' : 'bg-red-50';
    }
  };

  // TFL Section 2: Enhanced conditional styling for specific KPIs
  const getCardBorderColor = (title, value, threshold) => {
    if (!threshold) return 'border-[#cdeced]';
    
    const numericValue = typeof value === 'string' ? parseFloat(value.replace('%', '')) : value;
    
    // Success Rate: Below 99.5% -> Red border
    if (title === 'Success Rate' && threshold.type === 'min') {
      return numericValue >= 99.5 ? 'border-[#cdeced]' : 'border-red-300 border-2';
    }
    
    // Pending Transactions: Above 0.2% -> Orange border
    if (title === 'Pending Txns' && threshold.type === 'max') {
      return numericValue <= 0.2 ? 'border-[#cdeced]' : 'border-amber-300 border-2';
    }
    
    return 'border-[#cdeced]';
  };

  const getCardTextColor = (title, value, threshold) => {
    if (!threshold) return 'text-[#0a2533]';
    
    const numericValue = typeof value === 'string' ? parseFloat(value.replace('%', '')) : value;
    
    // Success Rate: Below 99.5% -> Red text
    if (title === 'Success Rate' && threshold.type === 'min') {
      return numericValue >= 99.5 ? 'text-[#0a2533]' : 'text-red-600';
    }
    
    // Pending Transactions: Above 0.2% -> Orange text
    if (title === 'Pending Txns' && threshold.type === 'max') {
      return numericValue <= 0.2 ? 'text-[#0a2533]' : 'text-amber-600';
    }
    
    return 'text-[#0a2533]';
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-status-success" />;
      case 'down':
        return <TrendingUp className="w-4 h-4 text-status-failure rotate-180" />;
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full" />;
    }
  };

  const numericValue = typeof value === 'string' ? parseFloat(value.replace('%', '')) : value;

  return (
    <motion.div 
      className={`bg-[#f0f9fa] rounded-lg p-6 border border-[#cdeced] hover:border-[#055b65]/30 hover:shadow-sm transition-all flex flex-col justify-between h-full ${getCardBorderColor(title, value, threshold)}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${color} flex-shrink-0`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-medium text-slate-500 truncate">{title}</h3>
            {threshold && (
              <div className="text-xs text-slate-400">
                Target: {threshold.type === 'min' ? '≥' : '≤'} {threshold.value}{threshold.unit || ''}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="flex flex-col justify-end flex-1">
        <div className="mb-3">
          <div className={`text-2xl font-bold ${getCardTextColor(title, value, threshold)}`}>
            {value}
            {unit && <span className="text-lg font-normal ml-1">{unit}</span>}
          </div>
          {change && (
            <div className="flex items-center space-x-1 mt-2">
              {getTrendIcon(trend)}
              <span className={`text-sm ${trend === 'up' ? 'text-[#055b65]' : 'text-red-600'}`}>
                {change}
              </span>
            </div>
          )}
        </div>
        
        {threshold && (
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${getThresholdBg(numericValue, threshold)} ${getThresholdColor(numericValue, threshold)} self-start`}>
            {numericValue >= (threshold.type === 'min' ? threshold.value : Infinity) || 
             numericValue <= (threshold.type === 'max' ? threshold.value : -Infinity) 
             ? 'OK' : 'Alert'}
          </div>
        )}
      </div>
    </motion.div >
  );
});

const KPICards = memo(() => {
  const { kpis } = useDashboard();
  
  // Use auto-refresh hook for 5-second updates
  const { isRunning } = useAutoRefresh(() => {}, 5000, { enabled: true, pauseOnHidden: true });

  const kpiData = [
    {
      title: 'Total Txn Today',
      value: kpis.totalTxnToday?.value || '2,847,392',
      unit: '',
      threshold: null,
      icon: TrendingUp,
      color: 'bg-blue-600',
      change: kpis.totalTxnToday?.change || '+12.5%',
      trend: kpis.totalTxnToday?.trend || 'up'
    },
    {
      title: 'Success Rate',
      value: kpis.successRate?.value || '99.87',
      unit: '%',
      threshold: { type: 'min', value: 99.5, unit: '%' },
      icon: Activity,
      color: 'bg-green-600',
      change: kpis.successRate?.change || '+0.03%',
      trend: kpis.successRate?.trend || 'up'
    },
    {
      title: 'Avg Response Time',
      value: kpis.avgLatency?.value || '127',
      unit: 'ms',
      threshold: { type: 'max', value: 200, unit: 'ms' },
      icon: Clock,
      color: 'bg-yellow-600',
      change: kpis.avgLatency?.change || '-8ms',
      trend: kpis.avgLatency?.trend || 'down'
    },
    {
      title: 'Pending Txns',
      value: kpis.pendingTxns?.value || '0.08',
      unit: '%',
      threshold: { type: 'max', value: 0.2, unit: '%' },
      icon: AlertTriangle,
      color: 'bg-orange-600',
      change: kpis.pendingTxns?.change || '-0.02%',
      trend: kpis.pendingTxns?.trend || 'down'
    },
    {
      title: 'Timeout Rate',
      value: kpis.timeoutRate?.value || '0.07',
      unit: '%',
      threshold: { type: 'max', value: 0.1, unit: '%' },
      icon: Clock,
      color: 'bg-red-600',
      change: kpis.timeoutRate?.change || '-0.01%',
      trend: kpis.timeoutRate?.trend || 'down'
    },
    {
      title: 'NPCI Status',
      value: kpis.npciStatus?.value || 'Connected',
      unit: '',
      threshold: null,
      icon: Wifi,
      color: 'bg-purple-600',
      change: kpis.npciStatus?.change || 'Stable',
      trend: kpis.npciStatus?.trend || 'stable'
    }
  ];

  return (
    <div className="relative">
      {/* Live Indicator */}
      <div className="absolute top-2 right-2 z-10 flex items-center space-x-2 bg-[#f0f9fa] px-3 py-1 rounded-full border border-[#cdeced]">
        <motion.div
          animate={isRunning ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 2, repeat: isRunning ? Infinity : 0 }}
          className={`w-2 h-2 rounded-full ${isRunning ? 'bg-[#055b65]' : 'bg-slate-500'}`}
        />
        <span className={`text-xs font-medium ${isRunning ? 'text-[#055b65]' : 'text-slate-500'}`}>
          {isRunning ? 'Live' : 'Paused'}
        </span>
      </div>
      
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 mb-6">
        {kpiData.map((kpi, index) => (
          <div key={index} className="h-full">
            <KPICard {...kpi} />
          </div>
        ))}
      </div>
    </div>
  );
});

export default KPICards;
