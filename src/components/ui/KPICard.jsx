import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, TrendingUp, TrendingDown } from 'lucide-react';

/**
 * KPICard Component - Glassmorphism 2.0 Premium Design
 * 
 * Features:
 * - Enhanced glassmorphism with backdrop blur
 * - Colorful accent glows based on status
 * - Animated sparkline charts
 * - Progress ring indicators with glow
 * - Framer Motion hover lift and scale effects
 */

// Sparkline Component with Glow Effect
const Sparkline = ({ data, color }) => {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 60;
    const y = 20 - ((value - min) / range) * 20;
    return `${x},${y}`;
  }).join(' ');
  
  const colors = { 
    green: '#10b981', 
    blue: '#3b82f6', 
    orange: '#f97316', 
    red: '#ef4444',
    emerald: '#34d399',
    cyan: '#22d3ee'
  };
  
  const strokeColor = colors[color] || '#3b82f6';
  
  return (
    <svg width="60" height="24" className="opacity-80">
      <defs>
        <filter id={`glow-${color}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <polyline 
        points={points} 
        fill="none" 
        stroke={strokeColor} 
        strokeWidth="2" 
        strokeLinecap="round"
        filter={`url(#glow-${color})`}
      />
    </svg>
  );
};

// Progress Ring Component with Glow
const ProgressRing = ({ value, max, color }) => {
  const percentage = Math.min((value / max) * 100, 100);
  const circumference = 2 * Math.PI * 18;
  const offset = circumference - (percentage / 100) * circumference;
  const colors = { 
    green: '#10b981', 
    blue: '#3b82f6', 
    orange: '#f97316', 
    red: '#ef4444',
    emerald: '#34d399',
    cyan: '#22d3ee'
  };
  const strokeColor = colors[color] || '#3b82f6';
  
  return (
    <div className="relative w-12 h-12">
      <svg className="w-12 h-12 transform -rotate-90">
        <defs>
          <filter id="ringGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <circle cx="24" cy="24" r="18" fill="none" stroke={`${strokeColor}33`} strokeWidth="4" />
        <motion.circle 
          cx="24" cy="24" r="18" 
          fill="none" 
          stroke={strokeColor} 
          strokeWidth="4" 
          strokeLinecap="round" 
          strokeDasharray={circumference} 
          initial={{ strokeDashoffset: circumference }} 
          animate={{ strokeDashoffset: offset }} 
          transition={{ duration: 1.5, ease: "easeOut" }}
          filter="url(#ringGlow)"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
        {Math.round(percentage)}%
      </div>
    </div>
  );
};

// Badge Component with Glass Effect
const Badge = ({ text, type }) => {
  const styles = {
    success: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.3)]',
    warning: 'bg-amber-500/20 text-amber-400 border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.3)]',
    error: 'bg-rose-500/20 text-rose-400 border-rose-500/40 shadow-[0_0_10px_rgba(244,63,94,0.3)]',
    info: 'bg-blue-500/20 text-blue-400 border-blue-500/40 shadow-[0_0_10px_rgba(59,130,246,0.3)]'
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${styles[type] || styles.info}`}>
      {text}
    </span>
  );
};

const KPICard = ({ 
  title, 
  value, 
  unit = '', 
  icon: Icon, 
  color = 'blue',
  target = null,
  targetUnit = '',
  showTarget = false,
  invertComparison = false,
  sparkline = null,
  progressRing = null,
  badge = null,
  index = 0,
  trend = null
}) => {
  // Determine if target is met
  const isTargetMet = React.useMemo(() => {
    if (!showTarget || target === null) return null;
    
    const numericValue = parseFloat(value.toString().replace(/[^0-9.-]/g, ''));
    const numericTarget = parseFloat(target.toString().replace(/[^0-9.-]/g, ''));
    
    if (invertComparison) {
      return numericValue <= numericTarget;
    } else {
      return numericValue >= numericTarget;
    }
  }, [value, target, showTarget, invertComparison]);

  // Enhanced color mapping with glow colors
  const colorClasses = {
    blue: {
      border: 'border-blue-500/30',
      borderHover: 'hover:border-blue-400/50',
      text: 'text-blue-400',
      iconBg: 'bg-blue-500/20',
      iconText: 'text-blue-400',
      glow: 'shadow-blue-500/20',
      glowHover: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]'
    },
    green: {
      border: 'border-emerald-500/30',
      borderHover: 'hover:border-emerald-400/50',
      text: 'text-emerald-400',
      iconBg: 'bg-emerald-500/20',
      iconText: 'text-emerald-400',
      glow: 'shadow-emerald-500/20',
      glowHover: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]'
    },
    orange: {
      border: 'border-amber-500/30',
      borderHover: 'hover:border-amber-400/50',
      text: 'text-amber-400',
      iconBg: 'bg-amber-500/20',
      iconText: 'text-amber-400',
      glow: 'shadow-amber-500/20',
      glowHover: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]'
    },
    red: {
      border: 'border-rose-500/30',
      borderHover: 'hover:border-rose-400/50',
      text: 'text-rose-400',
      iconBg: 'bg-rose-500/20',
      iconText: 'text-rose-400',
      glow: 'shadow-rose-500/20',
      glowHover: 'hover:shadow-[0_0_30px_rgba(244,63,94,0.3)]'
    },
    cyan: {
      border: 'border-cyan-500/30',
      borderHover: 'hover:border-cyan-400/50',
      text: 'text-cyan-400',
      iconBg: 'bg-cyan-500/20',
      iconText: 'text-cyan-400',
      glow: 'shadow-cyan-500/20',
      glowHover: 'hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]'
    },
    purple: {
      border: 'border-purple-500/30',
      borderHover: 'hover:border-purple-400/50',
      text: 'text-purple-400',
      iconBg: 'bg-purple-500/20',
      iconText: 'text-purple-400',
      glow: 'shadow-purple-500/20',
      glowHover: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]'
    }
  };

  // Determine status color based on target
  const getStatusColor = () => {
    if (!showTarget || isTargetMet === null) return colorClasses[color];
    if (isTargetMet) return colorClasses.green;
    return colorClasses.red;
  };

  const statusColor = getStatusColor();

  // Format value with commas for large numbers
  const formatValue = (val) => {
    if (typeof val === 'number') {
      return val.toLocaleString();
    }
    return val;
  };

  // Get trend icon
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : null;
  const trendColor = trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-rose-400' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 12, delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.03, 
        y: -5,
        transition: { type: "spring", stiffness: 400, damping: 15 } 
      }}
      className="group cursor-pointer"
    >
      <div className={`
        relative overflow-hidden rounded-2xl p-5 
        backdrop-blur-xl bg-[#112240]/80
        border ${statusColor.border} ${statusColor.borderHover}
        transition-all duration-500 ease-out
        shadow-lg ${statusColor.glow} ${statusColor.glowHover}
      `}>
        {/* Inner Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Top Accent Line */}
        <div className={`absolute top-0 left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-${color}-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        
        <div className="relative z-10">
          {/* Header with Icon, Badge and Sparkline */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <motion.div 
                className={`w-12 h-12 rounded-xl ${statusColor.iconBg} flex items-center justify-center backdrop-blur-sm border border-white/10`}
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Icon className={`w-6 h-6 ${statusColor.iconText}`} />
              </motion.div>
              
              {badge && <Badge text={badge.text} type={badge.type} />}
            </div>
            
            <div className="flex flex-col items-end gap-2">
              {sparkline && <Sparkline data={sparkline} color={color} />}
              {progressRing && <ProgressRing value={progressRing.value} max={progressRing.max} color={color} />}
            </div>
          </div>

          {/* KPI Value with Trend */}
          <div className="mb-2">
            <div className="flex items-center gap-2">
              <motion.div 
                className={`text-3xl font-bold ${statusColor.text} tabular-nums`}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
              >
                {formatValue(value)}{unit}
              </motion.div>
              {TrendIcon && (
                <TrendIcon className={`w-5 h-5 ${trendColor}`} />
              )}
            </div>
          </div>

          {/* KPI Title */}
          <div className="text-sm font-medium text-gray-400 mb-3">
            {title}
          </div>

          {/* Target Line */}
          {showTarget && target !== null && (
            <div className="flex items-center justify-between text-xs pt-3 border-t border-white/10">
              <span className="text-gray-500">
                Target: {target}{targetUnit}
              </span>
              <div className="flex items-center gap-1">
                {isTargetMet ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400 font-medium">On Target</span>
                  </>
                ) : (
                  <>
                    <X className="w-3 h-3 text-rose-400" />
                    <span className="text-rose-400 font-medium">Below Target</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default KPICard;
