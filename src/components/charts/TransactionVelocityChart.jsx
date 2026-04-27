import React, { useMemo, useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import highcharts3d from 'highcharts/highcharts-3d';
import { motion } from 'framer-motion';

// Initialize 3D module
if (typeof highcharts3d === 'function') {
  highcharts3d(Highcharts);
}

const TransactionVelocityChart = ({ data = {}, isLoading = false }) => {
  const [dynamicData, setDynamicData] = useState({
    successRate: data.successRate || 98.9,
    failureRate: data.failureRate || 0.9,
    avgResponse: data.avgResponse || 200,
    currentTPS: data.currentTPS || 100,
    activeBanks: data.activeBanks || 14
  });

  // Update dynamic data when prop data changes
  useEffect(() => {
    setDynamicData(prev => ({
      ...prev,
      ...data
    }));
  }, [data]);

  // Simulate real-time fluctuations
  useEffect(() => {
    if (isLoading) return;

    const interval = setInterval(() => {
      setDynamicData(prev => {
        // Success rate fluctuates slightly but stays high
        const successVar = (Math.random() - 0.5) * 0.2;
        const newSuccess = Math.min(100, Math.max(95, prev.successRate + successVar));
        
        // Failure rate is 100 - success - other factors, but let's just fluctuate it slightly
        const failVar = (Math.random() - 0.5) * 0.1;
        const newFail = Math.max(0.1, Math.min(2, prev.failureRate + failVar));

        // Response time fluctuates +/- 10ms
        const respVar = Math.floor((Math.random() - 0.5) * 20);
        const newResp = Math.max(150, Math.min(400, prev.avgResponse + respVar));

        // TPS fluctuates +/- 5
        const tpsVar = Math.floor((Math.random() - 0.5) * 10);
        const newTPS = Math.max(50, Math.min(200, prev.currentTPS + tpsVar));

        return {
          ...prev,
          successRate: Number(newSuccess.toFixed(1)),
          failureRate: Number(newFail.toFixed(1)),
          avgResponse: newResp,
          currentTPS: newTPS
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isLoading]);

  const chartOptions = useMemo(() => ({
    chart: {
      type: 'pie',
      backgroundColor: 'transparent',
      style: {
        fontFamily: 'Inter, system-ui, sans-serif'
      },
      options3d: {
        enabled: true,
        alpha: 45,
        beta: 0
      }
    },
    title: {
      text: 'Transaction Velocity & Health',
      y: 22,
      style: {
        color: '#1f2937',
        fontSize: '16px',
        fontWeight: '600'
      }
    },
    subtitle: {
      text: null
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        depth: 45,
        dataLabels: {
          enabled: true,
          format: '{point.name}: {point.y}%',
          distance: 15,
          style: {
            color: '#374151',
            fontWeight: '500',
            fontSize: '11px',
            textOutline: 'none'
          }
        },
        showInLegend: true,
        startAngle: -90,
        endAngle: 270,
        center: ['50%', '45%'],
        size: '80%',
        innerSize: '30%',
        animation: {
          duration: 800
        }
      }
    },
    legend: {
      align: 'center',
      verticalAlign: 'bottom',
      layout: 'horizontal',
      itemStyle: {
        color: '#6b7280',
        fontSize: '11px',
        fontWeight: '500'
      },
      symbolRadius: 4,
      squareSymbol: false,
      symbolWidth: 12,
      symbolHeight: 12,
      x: 0,
      y: 10
    },
    series: [{
      name: 'Metrics',
      data: [
        {
          name: 'Success Rate',
          y: dynamicData.successRate,
          color: '#10b981'
        },
        {
          name: 'Failure Rate', 
          y: dynamicData.failureRate,
          color: '#ef4444'
        },
        {
          name: 'Avg Response',
          y: 7, // Kept fixed visualization percentage
          color: '#3b82f6'
        },
        {
          name: 'Current TPS',
          y: 5, // Kept fixed visualization percentage
          color: '#f59e0b'
        },
        {
          name: 'Active Banks',
          y: 3, // Kept fixed visualization percentage
          color: '#8b5cf6'
        }
      ],
      colors: ['#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6']
    }],
    credits: {
      enabled: false
    },
    tooltip: {
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e5e7eb',
      borderRadius: 8,
      style: {
        color: '#1f2937',
        fontSize: '12px'
      },
      formatter: function() {
        let displayValue;
        if (this.point.name === 'Avg Response') {
          displayValue = dynamicData.avgResponse + 'ms';
        } else if (this.point.name === 'Current TPS') {
          displayValue = dynamicData.currentTPS;
        } else if (this.point.name === 'Active Banks') {
          displayValue = dynamicData.activeBanks;
        } else {
          displayValue = this.y + '%';
        }
        return `<b>${this.point.name}</b><br/>
                <span style="color: ${this.color}">Value: ${displayValue}</span>`;
      }
    }
  }), [dynamicData]);

  if (isLoading) {
    return (
      <motion.div 
        className="bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-2xl p-6 shadow-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-64 mb-8"></div>
          <div className="h-64 bg-gray-100 rounded-lg"></div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <HighchartsReact
        highcharts={Highcharts}
        options={chartOptions}
        containerProps={{
          style: { width: '100%', height: '300px' }
        }}
      />
    </motion.div>
  );
};

export default React.memo(TransactionVelocityChart);
