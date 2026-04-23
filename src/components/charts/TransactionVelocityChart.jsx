import React, { useMemo } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { motion } from 'framer-motion';

const TransactionVelocityChart = ({ data = {}, isLoading = false }) => {
  const defaultData = {
    successRate: 98.9,
    failureRate: 0.9,
    avgResponse: 200,
    currentTPS: 100
  };

  const chartData = useMemo(() => ({
    ...defaultData,
    ...data
  }), [data]);

  const chartOptions = useMemo(() => ({
    chart: {
      type: 'pie',
      backgroundColor: 'transparent',
      style: {
        fontFamily: 'Inter, system-ui, sans-serif'
      }
    },
    title: {
      text: 'Transaction Velocity & Health',
      style: {
        color: '#1f2937',
        fontSize: '18px',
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
        innerSize: '30%'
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
          y: 98.9, // 98.9% as requested
          color: '#10b981'
        },
        {
          name: 'Failure Rate', 
          y: 0.9, // 0.9% as requested
          color: '#ef4444'
        },
        {
          name: 'Avg Response',
          y: 7, // 7% as requested
          color: '#3b82f6'
        },
        {
          name: 'Current TPS',
          y: 5, // 5% as requested
          color: '#f59e0b'
        }
      ],
      colors: ['#10b981', '#ef4444', '#3b82f6', '#f59e0b']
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
          displayValue = chartData.avgResponse + 'ms';
        } else if (this.point.name === 'Current TPS') {
          displayValue = chartData.currentTPS;
        } else {
          displayValue = this.y + '%';
        }
        return `<b>${this.point.name}</b><br/>
                <span style="color: ${this.color}">Value: ${displayValue}</span>`;
      }
    }
  }), [chartData]);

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
