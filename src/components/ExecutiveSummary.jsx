import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Loader2, FileSpreadsheet, X } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import * as XLSX from 'xlsx';
import totalTxnsIcon from '../assets/Images/Total TXN.png';
import successTxnsIcon from '../assets/Images/Total Success Txn (2).png';
import failedTxnsIcon from '../assets/Images/Failure_Txn_Rate-removebg-preview.png';
import activeBanksIcon from '../assets/Images/Active Banks.png';
import successRateIcon from '../assets/Images/success txn rate.png';
import failureRateIcon from '../assets/Images/Failure_Txn_Rate-removebg-preview.png';
import avgResponseTimeIcon from '../assets/Images/Average Response Time.png';
import currentTpsIcon from '../assets/Images/Current TPS.png';
// import axios from 'axios'; // Temporarily disabled - using mock data only

const KPICard = ({ title, value, unit, threshold, iconUrl, icon: IconComponent, color, index }) => {
  const getStatusColor = (val, thresh) => {
    if (thresh.type === 'none') return 'blue';
    if (thresh.type === 'min') {
      return val >= thresh.value ? 'emerald' : 'rose';
    } else {
      return val <= thresh.value ? 'emerald' : 'rose';
    }
  };

  const status = getStatusColor(value, threshold);
  
  const colorMap = {
    emerald: {
      bg: 'bg-[#f0f9fa]',
      border: 'border-[#cdeced]',
      text: 'text-[#055b65]',
      glow: 'shadow-[#055b65]/10',
      glowHover: 'hover:shadow-[0_0_15px_rgba(5,91,101,0.15)]'
    },
    rose: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-600',
      glow: 'shadow-red-500/10',
      glowHover: 'hover:shadow-[0_0_15px_rgba(220,38,38,0.15)]'
    },
    blue: {
      bg: 'bg-[#f0f9fa]',
      border: 'border-[#cdeced]',
      text: 'text-[#055b65]',
      glow: 'shadow-[#055b65]/10',
      glowHover: 'hover:shadow-[0_0_15px_rgba(5,91,101,0.15)]'
    },
    amber: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-600',
      glow: 'shadow-amber-500/10',
      glowHover: 'hover:shadow-[0_0_15px_rgba(217,119,6,0.15)]'
    },
    purple: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-600',
      glow: 'shadow-purple-500/10',
      glowHover: 'hover:shadow-[0_0_15px_rgba(147,51,234,0.15)]'
    }
  };

  const colors = colorMap[status] || colorMap.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: 200, 
        damping: 15, 
        delay: index * 0.08 
      }}
      whileHover={{ 
        scale: 1.02, 
        y: -4,
        transition: { type: "spring", stiffness: 300, damping: 15 } 
      }}
      className="group cursor-pointer"
    >
      <div className={`
        relative overflow-hidden rounded-xl p-4 h-full min-h-[130px] w-full
        bg-[#f0f9fa]
        border ${colors.border}
        transition-all duration-500 ease-out
        shadow-sm ${colors.glow} ${colors.glowHover}
        hover:border-[#055b65]/30
        flex flex-col
      `}>
        {/* Inner Glass Shine */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Bottom Glow */}
        <div className={`absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r ${status === 'emerald' || status === 'blue' ? 'from-[#055b65]/0 via-[#055b65]/30 to-[#055b65]/0' : status === 'rose' ? 'from-red-500/0 via-red-400/30 to-red-500/0' : 'from-purple-500/0 via-purple-400/30 to-purple-500/0'} opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />
        
        <div className="relative z-10 flex flex-col h-full">
          {/* Header: Icon, Title, and Threshold Badge */}
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-md border border-slate-100 overflow-hidden flex-shrink-0">
                {IconComponent ? (
                  <IconComponent className="w-7 h-7 text-red-500" strokeWidth={2} />
                ) : (
                  <img src={iconUrl} alt={title} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="text-xs font-medium text-slate-500">
                {title}
              </div>
            </div>
            
            {threshold.type !== 'none' && (
              <div className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                status === 'emerald' || status === 'blue'
                  ? 'bg-[#055b65]/10 text-[#055b65] border-[#055b65]/30' 
                  : 'bg-red-50 text-red-600 border-red-200'
              }`}>
                {threshold.type === 'min' ? `≥${threshold.value}${unit}` : `≤${threshold.value}${unit}`}
              </div>
            )}
          </div>

          {/* Value - Large and Bold at Bottom */}
          <div className="flex-1 flex items-end">
            <span className={`text-xl font-bold tabular-nums tracking-tight ${status === 'emerald' || status === 'blue' ? 'text-[#055b65]' : 'text-[#0a2533]'}`}>
              {value}{unit}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const EquationOperator = ({ symbol, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, type: "spring", stiffness: 300, damping: 20 }}
    className="flex items-center justify-center"
  >
    <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center">
      <span className="text-[#055b65] font-bold text-sm">{symbol}</span>
    </div>
  </motion.div>
);

const ExecutiveSummary = () => {
  const { kpis } = useDashboard();
  const [reportDate, setReportDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [executiveData, setExecutiveData] = useState({
    totalTransactions: 125420,
    successCount: 123539,
    failedCount: 1881,
    successRate: 99.5,
    failureRate: 0.5,
    avgResponseTime: 120,
    totalTps: 45,
    activeBanks: 14
  });
  
  // IMPS connectivity status from kpis
  const isImpsConnected = kpis?.npciStatus?.status === 'Active' || kpis?.impsStatus?.connected || true;
  
  // Calculate min/max dates (8 days ago to today)
  const today = new Date();
  const eightDaysAgo = new Date(today);
  eightDaysAgo.setDate(today.getDate() - 8);
  
  const formatDateForInput = (date) => {
    return date.toISOString().split('T')[0];
  };
  
  const formatDateForDisplay = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };
  
  const isLiveData = formatDateForInput(reportDate) === formatDateForInput(today);
  
  // Fetch real data from backend when date changes
  useEffect(() => {
    const fetchExecutiveData = async () => {
      setIsLoading(true);
      setError(null);
      
      // TEMPORARILY COMMENTED OUT: Using mock data only for development
      // Uncomment the try-catch block below when API is ready
      
      /*
      try {
        const response = await axios.get(`/api/dashboard/summary?date=${formatDateForInput(reportDate)}`);
        
        const data = response.data;
        // Only update if API returns valid data
        if (data && data.totalTransactions) {
          setExecutiveData({
            totalTransactions: data.totalTransactions,
            successCount: data.successCount || 0,
            failedCount: data.failedCount || 0,
            successRate: data.successRate || 99.5,
            failureRate: data.failureRate || 0.5,
            avgResponseTime: data.avgResponseTime || 120,
            totalTps: data.totalTps || 45,
            activeBanks: data.activeBanks || 14
          });
        }
      } catch (err) {
        console.warn('API failed, using mock data fallback:', err);
        // Keep existing mock data on error
      }
      */
      
      // Simulate loading for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      setIsLoading(false);
    };
    
    fetchExecutiveData();
  }, [reportDate]);
  
  // Destructure executive data for use in cards
  const { 
    totalTransactions, 
    successCount, 
    failedCount, 
    successRate, 
    failureRate, 
    avgResponseTime, 
    totalTps, 
    activeBanks 
  } = executiveData;

  // Prepare export data
  const prepareExportData = () => {
    return {
      reportDate: formatDateForDisplay(reportDate),
      reportDateISO: formatDateForInput(reportDate),
      impsConnected: isImpsConnected,
      liveData: isLiveData,
      kpis: {
        totalTransactions: {
          title: 'Total Txns',
          value: totalTransactions.toLocaleString(),
          unit: ''
        },
        successCount: {
          title: 'Total Success Txns',
          value: successCount.toLocaleString(),
          unit: ''
        },
        failedCount: {
          title: 'Total Failed Txns',
          value: failedCount.toLocaleString(),
          unit: ''
        },
        activeBanks: {
          title: 'Active Banks',
          value: activeBanks.toString(),
          unit: ''
        },
        successRate: {
          title: 'Success Txn Rate',
          value: successRate.toString(),
          unit: '%'
        },
        failureRate: {
          title: 'Failure Txn Rate',
          value: failureRate.toString(),
          unit: '%'
        },
        avgResponseTime: {
          title: 'Avg Response Time',
          value: avgResponseTime.toString(),
          unit: 'ms'
        },
        totalTps: {
          title: 'Total TPS',
          value: totalTps.toString(),
          unit: ' TPS'
        }
      },
      generatedAt: new Date().toISOString()
    };
  };

  // Export to Excel
  const handleDownloadExcel = () => {
    const data = prepareExportData();
    const worksheetData = [
      ['Executive Summary Report'],
      ['Report Date:', data.reportDate],
      ['IMPS Connected:', data.impsConnected ? 'Yes' : 'No'],
      ['Live Data:', data.liveData ? 'Yes' : 'No'],
      [''],
      ['Metric', 'Value', 'Unit'],
      ...Object.values(data.kpis).map(kpi => [kpi.title, kpi.value, kpi.unit])
    ];

    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Executive Summary');
    
    const dateStr = data.reportDateISO.replace(/-/g, '_');
    XLSX.writeFile(workbook, `Executive_Summary_${dateStr}.xlsx`);
  };

  // Transaction equation cards (Total = Success + Failed)
  const transactionCards = [
    {
      title: 'Total Txns',
      value: totalTransactions.toLocaleString(),
      unit: '',
      threshold: { type: 'none', value: 0 },
      iconUrl: totalTxnsIcon,
      color: 'blue'
    },
    {
      title: 'Total Success Txns',
      value: successCount.toLocaleString(),
      unit: '',
      threshold: { type: 'min', value: 120000 },
      iconUrl: successTxnsIcon,
      color: 'emerald'
    },
    {
      title: 'Total Failed Txns',
      value: failedCount.toLocaleString(),
      unit: '',
      threshold: { type: 'max', value: 5000 },
      icon: X,
      color: 'rose'
    }
  ];

  // Standalone metric card
  const activeBanksCard = {
    title: 'Active Banks',
    value: activeBanks.toString(),
    unit: '',
    threshold: { type: 'none', value: 0 },
    iconUrl: activeBanksIcon,
    color: 'emerald',
    isActiveBanks: true
  };

  return (
    <div className="relative bg-[#f0f9fa] rounded-2xl border border-[#cdeced] p-4 shadow-sm hover:border-[#055b65]/20 transition-all h-auto">
  {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-[#f0f9fa]/80 rounded-2xl"
          >
            <div className="flex items-center gap-3 px-6 py-4 rounded-xl bg-[#f0f9fa] border border-[#cdeced] shadow-xl">
              <Loader2 className="w-5 h-5 text-[#055b65] animate-spin" />
              <span className="text-sm text-slate-500">Fetching Data...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header with Three-Column Grid Layout - Slim */}
      <div className="grid grid-cols-3 items-center mb-3">
        {/* Column 1 (Left): Title and Subtitle */}
        <div className="flex flex-col">
          <h2 className="text-xl font-bold text-[#055b65]">
            Executive Summary
          </h2>
          {/* Date Display Label as Subtitle */}
          <span className="text-xs text-slate-500 mt-1">
            Viewing report for <span className="text-[#055b65] font-medium">{formatDateForDisplay(reportDate)}</span>
          </span>
        </div>
        
        {/* Column 2 (Center): Date Picker */}
        <div className="flex items-center justify-center">
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 border border-[#cdeced] text-sm text-slate-500 hover:border-[#055b65]/30 transition-colors"
            >
              <Calendar className="w-4 h-4 text-[#055b65]" />
              <input
                type="date"
                value={formatDateForInput(reportDate)}
                min={formatDateForInput(eightDaysAgo)}
                max={formatDateForInput(today)}
                onChange={(e) => setReportDate(new Date(e.target.value))}
                className="bg-transparent border-none outline-none text-slate-500 text-sm cursor-pointer"
              />
            </motion.div>
          </div>
        </div>

        {/* Column 3 (Right): IMPS and Live/Historical Indicators */}
        <div className="flex items-center justify-end gap-3 text-[10px]">
          {/* NPCI Connection Status Indicator */}
          <motion.div 
            className="flex items-center gap-1.5 cursor-help"
            whileHover={{ scale: 1.02 }}
            title="NPCI Connection Status"
          >
            <div className={`w-2 h-2 rounded-full ${
              isImpsConnected 
                ? 'bg-emerald-500 animate-pulse' 
                : 'bg-rose-500'
            }`}></div>
            <span className={isImpsConnected ? 'text-[#055b65]' : 'text-rose-500'}>
              {isImpsConnected ? 'NPCI Connection: Active' : 'NPCI Connection: Down'}
            </span>
          </motion.div>
        </div>
      </div>
      
      {/* Spacer removed - using tighter spacing */}
      
      {/* Row 1 - Equation Cards with Flex Layout for Perfect Alignment */}
      <div className="hidden lg:flex items-stretch flex-nowrap gap-3 mb-4">
        {/* Total Transactions (Blue) */}
        <div className="flex-1 min-h-[130px]">
          <KPICard {...transactionCards[0]} index={0} />
        </div>
        
        {/* Equal Sign */}
        <div className="flex items-center justify-center self-center mx-1">
          <span className="text-2xl font-bold text-[#055b65] leading-none">=</span>
        </div>
        
        {/* Total Success Txns (Green) */}
        <div className="flex-1 min-h-[130px]">
          <KPICard {...transactionCards[1]} index={1} />
        </div>
        
        {/* Plus Sign */}
        <div className="flex items-center justify-center self-center mx-1">
          <span className="text-2xl font-bold text-[#055b65] leading-none">+</span>
        </div>
        
        {/* Total Failed Txns (Red) */}
        <div className="flex-1 min-h-[130px]">
          <KPICard {...transactionCards[2]} index={2} />
        </div>
        
        {/* Divider */}
        <div className="flex items-center justify-center self-center">
          <div className="w-px h-10 bg-slate-200 mx-1"></div>
        </div>
        
        {/* Active Banks */}
        <div className="flex-1 min-h-[130px]">
          <KPICard {...activeBanksCard} index={3} />
        </div>
      </div>
      
      {/* Row 1 - Mobile/Tablet Grid Layout (without symbols) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-4 mb-4">
        {/* Total Transactions (Blue) */}
        <div className="h-full min-h-[130px]">
          <KPICard {...transactionCards[0]} index={0} />
        </div>
        
        {/* Total Success Txns (Green) */}
        <div className="h-full min-h-[130px]">
          <KPICard {...transactionCards[1]} index={1} />
        </div>
        
        {/* Total Failed Txns (Red) */}
        <div className="h-full min-h-[130px]">
          <KPICard {...transactionCards[2]} index={2} />
        </div>
        
        {/* Active Banks */}
        <div className="h-full min-h-[130px]">
          <KPICard {...activeBanksCard} index={3} />
        </div>
      </div>
      
      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Row 2 - Detailed KPIs (Grid Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Success Txn Rate */}
        <div className="h-full min-h-[130px]">
          <KPICard 
            title="Success Txn Rate" 
            value={successRate.toString()} 
            unit="%" 
            threshold={{ type: 'min', value: 99 }} 
            iconUrl={successRateIcon}
            color="emerald" 
            index={4} 
          />
        </div>
        
        {/* Failure Txn Rate */}
        <div className="h-full min-h-[130px]">
          <KPICard 
            title="Failure Txn Rate" 
            value={failureRate.toString()} 
            unit="%" 
            threshold={{ type: 'max', value: 1 }} 
            iconUrl={failureRateIcon}
            color="rose" 
            index={5} 
          />
        </div>
        
        {/* Average Response Time */}
        <div className="h-full min-h-[130px]">
          <KPICard 
            title="Avg Response Time" 
            value={avgResponseTime.toString()} 
            unit="ms" 
            threshold={{ type: 'max', value: 200 }} 
            iconUrl={avgResponseTimeIcon}
            color="amber" 
            index={6} 
          />
        </div>
        
        {/* Total TPS */}
        <div className="h-full min-h-[130px]">
          <KPICard 
            title="Total TPS" 
            value={totalTps.toString()} 
            unit=" TPS" 
            threshold={{ type: 'none', value: 0 }} 
            iconUrl={currentTpsIcon}
            color="purple" 
            index={7} 
          />
        </div>
      </div>

      {/* Export Section - Single Compact Excel Button */}
      <div className="mt-4 pt-3 border-t border-[#cdeced] flex justify-end">
        <motion.button
          onClick={handleDownloadExcel}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#055b65] border border-[#055b65]/20 rounded-md text-[11px] text-white hover:bg-[#044a52] transition-colors duration-200"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span>Download  Report</span>
        </motion.button>
      </div>
    </div>
  );
};

export default ExecutiveSummary;
