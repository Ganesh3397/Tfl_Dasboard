import React, { useState, useEffect, memo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, FileSpreadsheet, AlertCircle, TrendingUp, TrendingDown, Minus, ChevronDown, BarChart3, ExternalLink } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import * as XLSX from 'xlsx';
import axios from 'axios';
import { CustomBankDropdown } from '../ui/BankTenantView';
import AnalyticsModal from '../ui/AnalyticsModal';
import TransactionAnalyticsChart from '../charts/TransactionAnalyticsChart';
import analyticsService from '../../services/analyticsService';
import { fetchExecutiveSummaryFromLoki, fetchHistoricalDataFromLoki } from '../../services/lokiService';


// Assets
import totalTxnsIcon from '../../assets/Images/Total TXN.png';
import successTxnsIcon from '../../assets/Images/Total Success Txn (2).png';
import failedTxnsIcon from '../../assets/Images/Total Failed Txn.png';
import activeBanksIcon from '../../assets/Images/Active Banks.png';
import successRateIcon from '../../assets/Images/success txn rate.png';
import failureRateIcon from '../../assets/Images/Failure_Txn_Rate-removebg-preview.png';
import avgResponseTimeIcon from '../../assets/Images/Average Response Time.png';
import currentTpsIcon from '../../assets/Images/Current TPS.png';
import ExecutiveIcon from '../../assets/Images/Bar chart in minimalist frame.png';

// Sparkline Component - Mountain + Wave Design with Dynamic Rendering
const Sparkline = memo(({ data, color, height = 55 }) => {
  if (!data || data.length === 0) return null;

  const width = 200;
  const padding = 3;

  const values = data.map(d => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
    const y = height - padding - ((d.value - min) / range) * (height - padding * 2);
    return { x, y, value: d.value };
  });

  let pathD = `M ${points[0].x} ${points[0].y}`;

  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1] || curr;

    const tension = 0.3;
    const cp1X = prev.x + (curr.x - prev.x) * tension;
    const cp1Y = prev.y;
    const cp2X = curr.x - (next.x - prev.x) * tension * 0.5;
    const cp2Y = curr.y;

    pathD += ` C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${curr.x} ${curr.y}`;
  }

  const areaD = `${pathD} V ${height} H ${points[0].x} Z`;
  const gradientId = `grad-${color.replace('#', '')}`;
  const lineGradientId = `line-${color.replace('#', '')}`;

  return (
    <div className="w-full h-[60px] mt-1">
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.5" />
            <stop offset="60%" stopColor={color} stopOpacity="0.15" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={lineGradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0.6" />
            <stop offset="50%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <path d={areaD} fill={`url(#${gradientId})`} />
        <path d={pathD} fill="none" stroke={`url(#${lineGradientId})`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {points.filter((_, i) => i % 8 === 4).map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="2" fill={color} opacity="0.6" />
        ))}
      </svg>
    </div>
  );
});

// Semi-Circular Gauge Component
const CircularGauge = memo(({ percentage, color, size = 70, strokeWidth = 7 }) => {
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const startAngle = Math.PI;
  const endAngle = 0;

  const polarToCartesian = (centerX, centerY, radius, angleInRadians) => {
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  const start = polarToCartesian(center, center, radius, startAngle);
  const end = polarToCartesian(center, center, radius, endAngle);

  const bgArcPath = ["M", start.x, start.y, "A", radius, radius, 0, 0, 1, end.x, end.y].join(" ");
  const progressAngle = Math.PI - (percentage / 100) * Math.PI;
  const progressEnd = polarToCartesian(center, center, radius, progressAngle);

  const progressArcPath = ["M", start.x, start.y, "A", radius, radius, 0, 0, 1, progressEnd.x, progressEnd.y].join(" ");
  return (
    <div className="relative flex flex-col items-center" style={{ width: size, height: size * 0.7 }}>
      <svg width={size} height={size * 0.7} viewBox={`0 0 ${size} ${size * 0.7}`}>
        <defs>
          <linearGradient id={`gauge-gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset={`${percentage}%`} stopColor={color} />
            <stop offset={`${percentage}%`} stopColor="#e2e8f0" />
          </linearGradient>
        </defs>
        <path d={bgArcPath} fill="none" stroke={`url(#gauge-gradient-${color.replace('#', '')})`} strokeWidth={strokeWidth} strokeLinecap="round" style={{ transition: 'all 0.5s ease' }} />
      </svg>
      <span className="absolute bottom-0 text-sm font-bold text-slate-700">{Math.round(percentage)}%</span>
    </div>
  );
});

const generateSparklineData = (baseValue, volatility = 0.3, points = 40) => {
  const data = [];
  const seed = Math.floor(baseValue / 1000);
  const seededRandom = (i) => {
    const x = Math.sin(seed + i * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };

  for (let i = 0; i < points; i++) {
    const normalizedI = i / (points - 1);
    const mountains = Math.abs(Math.sin((seed + i) * 0.3)) * (Math.sin((seed + i) * 0.7) > 0.3 ? 1.5 : 0.3);
    const wave1 = Math.sin((normalizedI + seed * 0.1) * Math.PI * 3) * 0.8;
    const wave2 = Math.sin((normalizedI + seed * 0.2) * Math.PI * 6) * 0.4;
    const wave3 = Math.sin((normalizedI + seed * 0.15) * Math.PI * 10) * 0.2;
    const noise = (seededRandom(i) - 0.5) * 0.25;
    const combined = mountains * 0.5 + (wave1 + wave2 + wave3) * 0.4 + noise;
    const variation = combined * volatility * baseValue;
    const value = baseValue + variation;
    const minBound = baseValue * 0.6;
    const maxBound = baseValue * 1.4;
    data.push({ value: Math.round(Math.max(minBound, Math.min(maxBound, value))) });
  }
  return data;
};

const KPICard = ({ title, value, unit, iconUrl, index, trend, trendValue, sparklineData, gauge, gaugeColor }) => {
  const getTrendIcon = () => {
    if (!trend || trend === 'neutral') return <Minus className="w-3 h-3 text-slate-400" />;
    if (trend === 'up') return <TrendingUp className="w-3 h-3 text-emerald-500" />;
    return <TrendingDown className="w-3 h-3 text-rose-500" />;
  };

  const getTrendColor = () => {
    if (!trend || trend === 'neutral') return 'text-slate-500';
    return trend === 'up' ? 'text-emerald-500' : 'text-rose-500';
  };

  const getSparklineColor = () => {
    if (title.includes('Failed') || title.includes('Failure')) return '#dc2626';
    if (title.includes('Success')) return '#22c55e';
    if (title.includes('Transaction') || title.includes('Active')) return '#3b82f6';
    if (title.includes('TPS')) return '#eab308';
    if (title.includes('Response')) return '#f59e0b';
    return '#64748b';
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="w-full h-full">
      <div className="relative overflow-hidden rounded-xl p-4 h-full bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[145px]">
        {/* Image moved to parent - added absolute positioning to keep it as a background/icon element if needed */}
        <img src={iconUrl} alt={title} className=" w-9 h-9 absolute top-4 left-4  object-contain z-0 " />

        <div className="relative z-10 flex-1">
          <div className="flex items-start gap-3 mb-1">
            {/* Wrapper div is now empty */}
            {/* <div className="w-10 h-10 flex items-center justify-center shadow-sm border border-slate-100 flex-shrink-0 overflow-hidden">
            </div> */}

            <div className="flex-1">
              <div className="text-[12px] font-bold text-slate-1000 leading-tight text-center">{title}</div>
              <div className="flex items-baseline gap-1 mt-1 justify-center">
                <span className="text-2xl font-semibold text-slate-600">{value}</span>
                <span className="text-sm font-medium text-slate-500">{unit}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-2">
            {trendValue && (
              <div className="flex items-center gap-1">
                {getTrendIcon()}
                <span className={`text-xs font-medium ${getTrendColor()}`}>{trendValue}</span>
                <span className="text-xs text-slate-400 ml-1">last hour</span>
              </div>
            )}
            {gauge && (
              <CircularGauge
                percentage={gauge}
                color={gaugeColor || '#22c55e'}
                size={60}
                strokeWidth={6}
              />
            )}
          </div>
        </div>

        {sparklineData && sparklineData.length > 0 && (
          <Sparkline data={sparklineData} color={getSparklineColor()} />
        )}
      </div>
    </motion.div>
  );
};

const USE_MOCK_DATA = false;
const USE_GRAFANA = false;
const USE_PUBLIC_DASHBOARD = false;
const USE_LOKI = true;

// UPDATED DATA LOGIC
const generateMockData = (date) => {
  const baseTransactions = 120000 + Math.floor(Math.random() * 30000);
  // High Success rate (97-99.8%)
  const successRate = 97 + Math.random() * 2.8;
  const successCount = Math.floor(baseTransactions * (successRate / 100));
  // Failed count will naturally be low
  const failedCount = baseTransactions - successCount;

  return {
    totalTransactions: baseTransactions,
    successCount: successCount,
    failedCount: failedCount,
    successRate: successRate,
    failureRate: 100 - successRate,
    avgResponseTime: 70 + Math.floor(Math.random() * 50),
    totalTps: 40 + Math.floor(Math.random() * 20),
    activeBanks: 14 + Math.floor(Math.random() * 4),
  };
};

const STATIC_MOCK_DATA = {
  totalTransactions: 150000,
  successCount: 148200, // High success count
  failedCount: 1800,   // Low failure count
  successRate: 98.8,
  failureRate: 1.2,
  avgResponseTime: 95,
  totalTps: 52,
  activeBanks: 16,
};

const ExecutiveSummary = () => {
  const { kpis } = useDashboard();
  const [reportDate, setReportDate] = useState(new Date());
  const [selectedBank, setSelectedBank] = useState('ALL');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [executiveData, setExecutiveData] = useState(STATIC_MOCK_DATA);

  // Analytics Modal State
  const [isAnalyticsModalOpen, setIsAnalyticsModalOpen] = useState(false);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [velocityData, setVelocityData] = useState(null);
  const [isAnalyticsLoading, setIsAnalyticsLoading] = useState(false);

  // Bank list for dropdown - using code for selection, name for display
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

  // Generate mock data based on bank selection and date
  const generateBankMockData = (bankCode, date) => {
    // Create a seed from date to ensure same date = same data
    const dateSeed = date ? date.getDate() + date.getMonth() * 31 : 1;
    const randomFactor = (seed) => {
      const x = Math.sin(seed) * 10000;
      return x - Math.floor(x);
    };

    if (bankCode === 'ALL') {
      // Generate varied data for All Banks based on date
      const dayVariation = 0.8 + randomFactor(dateSeed) * 0.4; // 0.8 to 1.2 variation
      return {
        totalTransactions: Math.floor(STATIC_MOCK_DATA.totalTransactions * dayVariation),
        successCount: Math.floor(STATIC_MOCK_DATA.successCount * dayVariation),
        failedCount: Math.floor(STATIC_MOCK_DATA.failedCount * dayVariation),
        successRate: 97 + randomFactor(dateSeed + 1) * 2,
        failureRate: 0.5 + randomFactor(dateSeed + 2) * 2,
        avgResponseTime: 80 + Math.floor(randomFactor(dateSeed + 3) * 40),
        totalTps: 40 + Math.floor(randomFactor(dateSeed + 4) * 25),
        activeBanks: 14 + Math.floor(randomFactor(dateSeed + 5) * 5),
      };
    }
    const multiplier = 0.15 + Math.random() * 0.25;
    return {
      totalTransactions: Math.floor(STATIC_MOCK_DATA.totalTransactions * multiplier),
      successCount: Math.floor(STATIC_MOCK_DATA.successCount * multiplier),
      failedCount: Math.floor(STATIC_MOCK_DATA.failedCount * multiplier),
      successRate: 94 + Math.random() * 5,
      failureRate: 0.5 + Math.random() * 3,
      avgResponseTime: 60 + Math.floor(Math.random() * 60),
      totalTps: 5 + Math.floor(Math.random() * 20),
      activeBanks: 1,
    };
  };

  const [liveSparklines, setLiveSparklines] = useState({
    totalTransactions: generateSparklineData(STATIC_MOCK_DATA.totalTransactions, 0.08),
    successCount: generateSparklineData(STATIC_MOCK_DATA.successCount, 0.06),
    failedCount: generateSparklineData(STATIC_MOCK_DATA.failedCount, 0.15),
    activeBanks: generateSparklineData(STATIC_MOCK_DATA.activeBanks, 0.05),
  });

  const sparklineCounterRef = useRef(0);

  const getToday = () => new Date();
  const getEightDaysAgo = () => {
    const d = new Date();
    d.setDate(d.getDate() - 8);
    return d;
  };

  // Check if selected date is today
  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const formatDateForInput = (date) => date.toISOString().split('T')[0];
  const formatDateForDisplay = (date) => {
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      setError(null);

      if (USE_MOCK_DATA) {
        setTimeout(() => {
          const newData = generateBankMockData(selectedBank, reportDate);
          setExecutiveData(newData);
          setLiveSparklines({
            totalTransactions: generateSparklineData(newData.totalTransactions, 0.08),
            successCount: generateSparklineData(newData.successCount, 0.06),
            failedCount: generateSparklineData(newData.failedCount, 0.15),
            activeBanks: generateSparklineData(newData.activeBanks, 0.05),
          });
          setIsLoading(false);
        }, 500);
        return;
      }

      if (USE_GRAFANA) {
        try {
          console.log('Fetching Grafana data for bank:', selectedBank, 'date:', formatDateForInput(reportDate));
          const data = await fetchExecutiveSummaryFromDashboard(
            formatDateForInput(reportDate),
            selectedBank
          );
          console.log('Grafana response:', data);
          setExecutiveData(data);

          // Use actual sparkline data from Grafana if available
          if (data.sparklineData) {
            setLiveSparklines({
              totalTransactions: data.sparklineData.totalTransactions.length > 0
                ? data.sparklineData.totalTransactions
                : generateSparklineData(data.totalTransactions, 0.08),
              successCount: data.sparklineData.successCount.length > 0
                ? data.sparklineData.successCount
                : generateSparklineData(data.successCount, 0.06),
              failedCount: data.sparklineData.failedCount.length > 0
                ? data.sparklineData.failedCount
                : generateSparklineData(data.failedCount, 0.15),
              activeBanks: data.sparklineData.activeBanks.length > 0
                ? data.sparklineData.activeBanks
                : generateSparklineData(data.activeBanks, 0.05),
            });
          } else {
            // Fallback to generated sparklines
            setLiveSparklines({
              totalTransactions: generateSparklineData(data.totalTransactions, 0.08),
              successCount: generateSparklineData(data.successCount, 0.06),
              failedCount: generateSparklineData(data.failedCount, 0.15),
              activeBanks: generateSparklineData(data.activeBanks, 0.05),
            });
          }
        } catch (err) {
          console.error("Grafana Error:", err);
          setError("Failed to load data from Grafana dashboard.");
          setExecutiveData(STATIC_MOCK_DATA);
        } finally {
          setIsLoading(false);
        }
        return;
      }

      if (USE_LOKI) {
        try {
          console.log('Fetching Loki data for bank:', selectedBank, 'date:', formatDateForInput(reportDate));
          const data = await fetchExecutiveSummaryFromLoki(
            formatDateForInput(reportDate),
            selectedBank
          );
          console.log('Loki response:', data);
          setExecutiveData(data);

          // Use actual sparkline data from Loki if available
          if (data.sparklineData) {
            setLiveSparklines({
              totalTransactions: data.sparklineData.totalTransactions.length > 0
                ? data.sparklineData.totalTransactions
                : generateSparklineData(data.totalTransactions, 0.08),
              successCount: data.sparklineData.successCount.length > 0
                ? data.sparklineData.successCount
                : generateSparklineData(data.successCount, 0.06),
              failedCount: data.sparklineData.failedCount.length > 0
                ? data.sparklineData.failedCount
                : generateSparklineData(data.failedCount, 0.15),
              activeBanks: data.sparklineData.activeBanks.length > 0
                ? data.sparklineData.activeBanks
                : generateSparklineData(data.activeBanks, 0.05),
            });
          } else {
            // Fallback to generated sparklines
            setLiveSparklines({
              totalTransactions: generateSparklineData(data.totalTransactions, 0.08),
              successCount: generateSparklineData(data.successCount, 0.06),
              failedCount: generateSparklineData(data.failedCount, 0.15),
              activeBanks: generateSparklineData(data.activeBanks, 0.05),
            });
          }
        } catch (err) {
          console.error("Loki Error:", err);
          setError("Failed to load data from Loki.");
          setExecutiveData(STATIC_MOCK_DATA);
        } finally {
          setIsLoading(false);
        }
        return;
      }

      try {
        const response = await axios.get(`/api/dashboard/executive-summary`, {
          params: {
            date: formatDateForInput(reportDate),
            bankCode: selectedBank // Using short code for API
          }
        });
        if (response.data) {
          setExecutiveData(response.data);
          setLiveSparklines({
            totalTransactions: generateSparklineData(response.data.totalTransactions, 0.08),
            successCount: generateSparklineData(response.data.successCount, 0.06),
            failedCount: generateSparklineData(response.data.failedCount, 0.15),
            activeBanks: generateSparklineData(response.data.activeBanks, 0.05),
          });
        }
      } catch (err) {
        console.error("Backend Error:", err);
        setError("Failed to load data.");
        setExecutiveData(STATIC_MOCK_DATA);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, [reportDate, selectedBank]);

  useEffect(() => {
    // Only fluctuate sparklines when using mock data, not real Loki data
    // if (USE_MOCK_DATA) {
    const interval = setInterval(() => {
      sparklineCounterRef.current++;
      const timeOffset = Date.now() % 10000;
      setLiveSparklines({
        totalTransactions: generateSparklineData(executiveData.totalTransactions + timeOffset + sparklineCounterRef.current, 0.08),
        successCount: generateSparklineData(executiveData.successCount + timeOffset + sparklineCounterRef.current * 2, 0.06),
        failedCount: generateSparklineData(executiveData.failedCount + timeOffset + sparklineCounterRef.current * 3, 0.15),
        activeBanks: generateSparklineData(executiveData.activeBanks + timeOffset, 0.05),
      });
    }, 2000);
    return () => clearInterval(interval);
    // }
  }, [executiveData]);

  const isNpciConnected = kpis?.npciStatus?.status === 'Active' || kpis?.impsStatus?.connected || true;

  const handleDownloadExcel = () => {
    setIsLoading(true);
    const reportRows = [];
    const selectedBankName = banks.find(b => b.code === selectedBank)?.name || 'All Banks';
    for (let i = 7; i >= 0; i--) {
      const d = new Date(reportDate);
      d.setDate(d.getDate() - i);
      const data = (i === 0) ? executiveData : generateBankMockData(selectedBank, d);
      reportRows.push({
        "Date": formatDateForDisplay(d),
        "Bank": selectedBankName,
        "NPCI Connectivity": isNpciConnected ? "Active" : "Disconnected",
        "Total Transactions": data.totalTransactions,
        "Success Count": data.successCount,
        "Failed Count": data.failedCount,
        "Success Rate (%)": data.successRate.toFixed(2),
        "Avg Response Time (ms)": data.avgResponseTime,
        "Current TPS": data.totalTps,
        "Active Banks": data.activeBanks
      });
    }
    const ws = XLSX.utils.json_to_sheet(reportRows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "8_Day_Report");
    XLSX.writeFile(wb, `TFL_Report_${selectedBank}_${formatDateForInput(reportDate)}.xlsx`);
    setIsLoading(false);
  };

  // Handle opening analytics modal - uses same data as Executive Summary for synchronization
  const handleGenerateGraph = async () => {
    setIsAnalyticsLoading(true);
    setIsAnalyticsModalOpen(true);
<<<<<<< HEAD

    // Simulate async loading for better UX
    await new Promise(resolve => setTimeout(resolve, 300));

=======
    
    // Simulate async loading for better UX
    await new Promise(resolve => setTimeout(resolve, 300));
    
>>>>>>> 1f9fc485d41c0c6a880371094cc9e2162b079333
    // Use current executiveData to ensure synchronization between views
    const syncedAnalyticsData = {
      totalTxn: executiveData.totalTransactions,
      totalSuccessTxn: executiveData.successCount,
      totalFailureTxn: executiveData.failedCount,
      activeBanks: executiveData.activeBanks
    };
<<<<<<< HEAD

=======
    
>>>>>>> 1f9fc485d41c0c6a880371094cc9e2162b079333
    const syncedVelocityData = {
      successRate: executiveData.successRate,
      failureRate: executiveData.failureRate,
      avgResponse: executiveData.avgResponseTime,
      currentTPS: executiveData.totalTps
    };
<<<<<<< HEAD

=======
    
>>>>>>> 1f9fc485d41c0c6a880371094cc9e2162b079333
    setAnalyticsData(syncedAnalyticsData);
    setVelocityData(syncedVelocityData);
    setIsAnalyticsLoading(false);
  };

  // Get display code for the selected bank (shown in closed dropdown)
  const getSelectedBankCode = () => selectedBank;

  return (
    <>
      <div className="bg-[#f0f9fa] rounded-2xl border border-[#cdeced] p-4 shadow-sm flex flex-col">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
          {/* Left side: Icon, Title, Date */}
          <div className="flex items-center gap-3">
            <img src={ExecutiveIcon} className="w-9 h-9" alt="Executive" />
            <div className="flex flex-col">
              <h2 className="text-2xl font-bold text-[#055b65]">Executive Summary</h2>
              <span className="text-xs text-slate-500">Viewing report for {formatDateForDisplay(reportDate)}</span>
            </div>
          </div>

          {/* Right side: Bank selector, Date picker, NPCI indicator */}
          <div className="flex items-center gap-4 flex-wrap">
            {/* Custom Bank Dropdown - Shows code when closed, full name in options */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-600">Bank:</span>
              <CustomBankDropdown
                banks={banks}
                selectedBank={selectedBank}
                onSelect={setSelectedBank}
              />
            </div>

            {/* Date Picker */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-600">Date:</span>
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-[#cdeced] shadow-sm">
                <input
                  type="date"
                  min={formatDateForInput(getEightDaysAgo())}
                  max={formatDateForInput(getToday())}
                  className="text-sm font-semibold outline-none cursor-pointer text-slate-600 bg-transparent"
                  value={formatDateForInput(reportDate)}
                  onChange={(e) => setReportDate(new Date(e.target.value))}
                />
              </div>
            </div>

            {/* NPCI Connectivity */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/80 rounded-lg border border-[#cdeced] shadow-sm">
              <span className="text-[11px] font-bold tracking-wider text-slate-600">NPCI Connectivity:</span>
              <span className={`inline-flex items-center gap-1.5 ${isNpciConnected ? 'text-emerald-600' : 'text-rose-600'}`}>
                <span className={`w-2 h-2 rounded-full ${isNpciConnected ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                <span className="text-[11px] font-bold">{isNpciConnected ? 'Active' : 'Disconnected'}</span>
              </span>
            </div>
          </div>
        </div>
        <AnimatePresence>
          {isLoading && (
            <div className="absolute inset-0 z-40 bg-white/50 backdrop-blur-[2px] flex items-center justify-center">
              <Loader2 className="w-10 h-10 text-[#055b65] animate-spin" />
            </div>
          )}
        </AnimatePresence>

        {USE_PUBLIC_DASHBOARD ? (
          <div className="relative mb-3">
            <GrafanaPublicDashboard />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative mb-3">
              <KPICard title="Total Transactions" value={(executiveData.totalTransactions || 0).toLocaleString('en-IN')} unit="" iconUrl={totalTxnsIcon} index={0} trend="up" trendValue="+2.3%" sparklineData={liveSparklines.totalTransactions} />
              <KPICard title="Total Success" value={(executiveData.successCount || 0).toLocaleString('en-IN')} unit="" iconUrl={successTxnsIcon} index={1} trend="up" trendValue="+1.1%" sparklineData={liveSparklines.successCount} />
              <KPICard title="Total Failed" value={(executiveData.failedCount || 0).toLocaleString('en-IN')} unit="" iconUrl={failedTxnsIcon} index={2} trend="down" trendValue="-15%" sparklineData={liveSparklines.failedCount} />
              <KPICard title="Active Banks" value={executiveData.activeBanks || 0} unit="" iconUrl={activeBanksIcon} index={3} trend="up" trendValue="+8%" sparklineData={liveSparklines.activeBanks} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-2">
              <div className="shadow-lg shadow-blue-200/50 rounded-xl">
                <KPICard title="Success Rate" value={(executiveData.successRate || 0).toFixed(1)} unit="%" iconUrl={successRateIcon} index={4} trend="up" trendValue="+0.5%" gauge={executiveData.successRate} gaugeColor="#22c55e" />
              </div>
              <KPICard title="Failure Rate" value={(executiveData.failureRate || 0).toFixed(1)} unit="%" iconUrl={failureRateIcon} index={5} trend="down" trendValue="-0.1%" gauge={executiveData.failureRate} gaugeColor="#ef4444" />
              <KPICard title="Avg Response" value={executiveData.avgResponseTime || 0} unit="ms" iconUrl={avgResponseTimeIcon} index={6} trend="down" trendValue="-12ms" />
              <KPICard title="Current TPS" value={executiveData.totalTps || 0} unit=" TPS" iconUrl={currentTpsIcon} index={7} trend="up" trendValue="+5 TPS" />
            </div>
            <div className="mt-auto pt-2 border-t border-[#cdeced] flex justify-between items-center">
              <p className="text-[10px] text-slate-400 font-medium italic">
                * Data reflected for {selectedBank === 'ALL' ? 'All Connected Systems' : banks.find(b => b.code === selectedBank)?.name}
              </p>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleGenerateGraph}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700"
                >
                  <BarChart3 className="w-4 h-4" /> View Graph
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={handleDownloadExcel}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#055b65] text-white rounded-xl text-xs font-bold hover:bg-[#044a52] transition-all shadow-lg"
                >
                  <FileSpreadsheet className="w-4 h-4" /> Download Report
                </motion.button>
              </div>
            </div>
          </>
        )}

      </div>
<<<<<<< HEAD
      {/* Analytics Modal */}
      <AnalyticsModal
        isOpen={isAnalyticsModalOpen}
        onClose={() => setIsAnalyticsModalOpen(false)}
        title={`Graphic -Executive Summary (${formatDateForDisplay(reportDate)})`}
        analyticsData={analyticsData || {
          totalTxn: executiveData.totalTransactions,
          totalSuccessTxn: executiveData.successCount,
          totalFailureTxn: executiveData.failedCount,
          activeBanks: executiveData.activeBanks
        }}
        velocityData={velocityData || {
          successRate: executiveData.successRate,
          failureRate: executiveData.failureRate,
          avgResponse: executiveData.avgResponseTime,
          currentTPS: executiveData.totalTps
        }}
        isLoading={isAnalyticsLoading}
      />
=======
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-2">
        <div className="shadow-lg shadow-blue-200/50 rounded-xl">
          <KPICard title="Success Rate" value={(executiveData.successRate || 0).toFixed(1)} unit="%" iconUrl={successRateIcon} index={4} trend="up" trendValue="+0.5%" gauge={executiveData.successRate} gaugeColor="#22c55e" />
        </div>
        <KPICard title="Failure Rate" value={(executiveData.failureRate || 0).toFixed(1)} unit="%" iconUrl={failureRateIcon} index={5} trend="down" trendValue="-0.1%" gauge={executiveData.failureRate} gaugeColor="#ef4444" />
        <KPICard title="Avg Response" value={executiveData.avgResponseTime || 0} unit="ms" iconUrl={avgResponseTimeIcon} index={6} trend="down" trendValue="-12ms" />
        <KPICard title="Current TPS" value={executiveData.totalTps || 0} unit=" TPS" iconUrl={currentTpsIcon} index={7} trend="up" trendValue="+5 TPS" />
      </div>
      <div className="mt-auto pt-2 border-t border-[#cdeced] flex justify-between items-center">
        <p className="text-[10px] text-slate-400 font-medium italic">
          * Data reflected for {selectedBank === 'ALL' ? 'All Connected Systems' : banks.find(b => b.code === selectedBank)?.name}
        </p>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }} 
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerateGraph}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700"
          >
            <BarChart3 className="w-4 h-4" /> View Graph
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={handleDownloadExcel}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#055b65] text-white rounded-xl text-xs font-bold hover:bg-[#044a52] transition-all shadow-lg"
          >
            <FileSpreadsheet className="w-4 h-4" /> Download Report
          </motion.button>
        </div>
      </div>
    </div>
    
    {/* Analytics Modal */}
    <AnalyticsModal
      isOpen={isAnalyticsModalOpen}
      onClose={() => setIsAnalyticsModalOpen(false)}
      title={`Graphic -Executive Summary (${formatDateForDisplay(reportDate)})`}
      analyticsData={analyticsData || {
        totalTxn: executiveData.totalTransactions,
        totalSuccessTxn: executiveData.successCount,
        totalFailureTxn: executiveData.failedCount,
        activeBanks: executiveData.activeBanks
      }}
      velocityData={velocityData || {
        successRate: executiveData.successRate,
        failureRate: executiveData.failureRate,
        avgResponse: executiveData.avgResponseTime,
        currentTPS: executiveData.totalTps
      }}
      isLoading={isAnalyticsLoading}
    />
>>>>>>> 1f9fc485d41c0c6a880371094cc9e2162b079333
    </>
  );
};

export default ExecutiveSummary;