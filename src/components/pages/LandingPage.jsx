import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  ArrowRight, 
  TrendingUp, 
  Clock, 
  Activity, 
  Zap, 
  AlertTriangle
} from 'lucide-react';
import KPICard from '../ui/KPICard';

/**
 * Premium Landing Page - Enterprise Monitoring Dashboard Entry Point
 * 
 * Features:
 * - Glassmorphism 2.0 design with animated orbs
 * - Neon glowing digital clock
 * - Staggered entrance animations
 * - Premium shimmer button with arrow animation
 * - KPI cards with sparklines, progress rings, and badges
 */

const LandingPage = ({ onViewChange }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Live clock update
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  // KPI data with visualizations
  const kpiData = [
    {
      title: 'Success Rate',
      value: 99.8,
      unit: '%',
      icon: TrendingUp,
      color: 'green',
      target: 99.5,
      showTarget: true,
      progressRing: { value: 99.8, max: 100 },
      badge: { text: 'Target Met', type: 'success' },
      glowColor: 'shadow-green-500/20'
    },
    {
      title: 'Decline Txns',
      value: 0.12,
      unit: '%',
      icon: Clock,
      color: 'blue',
      target: 0.2,
      showTarget: true,
      invertComparison: true,
      sparkline: [0.15, 0.18, 0.14, 0.16, 0.12],
      badge: { text: 'Optimal', type: 'success' },
      glowColor: 'shadow-blue-500/20'
    },
    {
      title: 'Total Transactions',
      value: 125847,
      unit: '',
      icon: Activity,
      color: 'blue',
      sparkline: [118000, 120500, 122000, 124200, 125847],
      badge: { text: '+6.4%', type: 'success' },
      glowColor: 'shadow-purple-500/20'
    },
    {
      title: 'Avg Response Time',
      value: 0.85,
      unit: 's',
      icon: Zap,
      color: 'orange',
      target: 1.0,
      showTarget: true,
      invertComparison: true,
      progressRing: { value: 0.85, max: 2.0 },
      badge: { text: 'Fast', type: 'success' },
      glowColor: 'shadow-yellow-500/20'
    },
    {
      title: 'Error Rate',
      value: 0.02,
      unit: '%',
      icon: AlertTriangle,
      color: 'red',
      target: 0.5,
      showTarget: true,
      invertComparison: true,
      sparkline: [0.05, 0.04, 0.03, 0.025, 0.02],
      badge: { text: 'Excellent', type: 'success' },
      glowColor: 'shadow-red-500/20'
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0a0f1e]">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl"
          animate={{
            x: [0, 60, 0],
            y: [0, -30, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        {/* Logo - Top Left */}
        <motion.div 
          className="absolute top-8 left-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.img 
            src="data:image/png;base64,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"
            alt="Business Remedies Logo" 
            className="h-24 w-auto object-contain rounded-xl border-2 border-white/30 drop-shadow-md shadow-blue-500/20"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
        </motion.div>

        {/* Live Clock - Top Center */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <motion.div
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-cyan-500/30 backdrop-blur-xl"
            animate={{ 
              boxShadow: [
                '0 0 15px rgba(6, 182, 212, 0.4)',
                '0 0 30px rgba(6, 182, 212, 0.6)',
                '0 0 15px rgba(6, 182, 212, 0.4)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-2xl md:text-3xl font-mono font-bold text-cyan-400 tracking-wider">
              {currentTime.toLocaleTimeString('en-US', { 
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              })}
            </span>
          </motion.div>
        </motion.div>

        {/* Central Content Container */}
        <div className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto">
            {/* Hero Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center mb-12"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex justify-center items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 mb-6 mx-auto w-fit"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-medium text-emerald-400">System Operational</span>
              </motion.div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
                Real-Time Transaction
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400">
                  Monitoring Dashboard
                </span>
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                Enterprise-grade monitoring with live KPIs, flow matrices, and comprehensive analytics
              </p>
            </motion.div>

            {/* KPI Cards Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8 w-full"
            >
              {kpiData.map((kpi, index) => (
                <motion.div key={kpi.title} variants={itemVariants}>
                  <KPICard {...kpi} index={index} />
                </motion.div>
              ))}
            </motion.div>

            {/* Go to Dashboard Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex justify-center mt-12"
            >
              <motion.button
                onClick={() => onViewChange && onViewChange('dashboard')}
                className="group relative overflow-hidden w-full max-w-md"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Shimmer Effect Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600" />
                
                {/* Animated Shimmer */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{
                    x: ['-200%', '200%']
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />

                {/* Glow Effect */}
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />

                {/* Button Content */}
                <div className="relative flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-white font-semibold text-lg border border-white/20 backdrop-blur-sm">
                  <LayoutDashboard className="w-6 h-6" />
                  <span>Go to Dashboard</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.div>
                </div>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
  );
};

export default LandingPage;
