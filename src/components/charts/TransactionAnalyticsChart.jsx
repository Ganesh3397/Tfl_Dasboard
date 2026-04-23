import React, { useMemo } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Highcharts3D from 'highcharts/highcharts-3d';
import { motion } from 'framer-motion';

// Initialize 3D modules with error handling
try {
  Highcharts3D(Highcharts);
} catch (error) {
  console.error('Highcharts 3D initialization error:', error);
  // Fallback to 2D if 3D fails
}

const TransactionAnalyticsChart = ({ data = {}, isLoading = false }) => {
  const defaultData = {
    totalTxn: 750000,
    totalSuccessTxn: 100000,
    totalFailureTxn: 50000,
    activeBanks: 14
  };

  const chartData = useMemo(() => ({
    ...defaultData,
    ...data
  }), [data]);

  const chartOptions = useMemo(() => ({
    chart: {
      type: 'column',
      backgroundColor: 'transparent',
      style: {
        fontFamily: 'Inter, system-ui, sans-serif'
      },
      marginTop: 50,
      marginBottom: 80,
      marginLeft: 80,
      marginRight: 40,
      // 3D configuration (will work if 3D module loads)
      options3d: {
        enabled: true,
        alpha: 15,
        beta: 0,
        depth: 100,
        viewDistance: 25
      }
    },
    title: {
      text: 'Transaction Analytics',
      style: {
        color: '#1f2937',
        fontSize: '20px',
        fontWeight: '600'
      }
    },
    subtitle: {
      // text: 'Real-time transaction metrics overview',
      style: {
        color: '#6b7280',
        fontSize: '12px'
      }
    },
    plotOptions: {
      column: {
        colorByPoint: true,
        pointPadding: 0.1,
        groupPadding: 0.1,
        borderWidth: 0,
        borderRadius: 4,
        shadow: {
          color: 'rgba(0, 0, 0, 0.2)',
          offsetX: 2,
          offsetY: 2,
          opacity: 0.5,
          width: 4
        },
        dataLabels: {
          enabled: true,
          inside: false,
          color: '#1f2937',
          style: {
            fontSize: '11px',
            fontWeight: '600',
            textOutline: 'none'
          },
          formatter: function() {
            return Highcharts.numberFormat(this.y, 0);
          },
          y: -10
        },
        animation: {
          duration: 1000,
          easing: 'easeOutBounce'
        },
        // 3D depth properties
        depth: 50,
        groupZPadding: 10
      }
    },
    xAxis: {
      categories: ['Total Txn', 'Total Success Txn', 'Total Failure Txn', 'Active Banks'],
      labels: {
        style: {
          color: '#374151',
          fontSize: '11px',
          fontWeight: '500'
        },
        y: 15,
        rotation: 0,
        textAlign: 'center'
      },
      lineColor: '#e5e7eb',
      tickColor: '#e5e7eb',
      gridLineWidth: 0,
      title: {
        // text: 'Transaction Categories',
        style: {
          color: '#374151',
          fontSize: '12px',
          fontWeight: '600'
        },
        margin: 20
      }
    },
    yAxis: {
      min: 0,
      max: 800000,
      labels: {
        style: {
          color: '#374151',
          fontSize: '10px'
        },
        formatter: function() {
          return Highcharts.numberFormat(this.value, 0);
        }
      },
      lineColor: '#e5e7eb',
      tickColor: '#e5e7eb',
      gridLineColor: '#f3f4f6',
      title: {
        text: 'Transaction Volume',
        style: {
          color: '#374151',
          fontSize: '12px',
          fontWeight: '600'
        }
      }
    },
    legend: {
      enabled: false
    },
    series: [{
      name: 'Transaction Metrics',
      data: [
        {
          y: chartData.totalTxn,
          color: {
            linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
            stops: [
              [0, '#3b82f6'],
              [1, '#1d4ed8']
            ]
          }
        },
        {
          y: chartData.totalSuccessTxn,
          color: {
            linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
            stops: [
              [0, '#10b981'],
              [1, '#059669']
            ]
          }
        },
        {
          y: chartData.totalFailureTxn,
          color: {
            linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
            stops: [
              [0, '#ef4444'],
              [1, '#dc2626']
            ]
          }
        },
        {
          y: chartData.activeBanks,
          color: {
            linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
            stops: [
              [0, '#f59e0b'],
              [1, '#d97706']
            ]
          }
        }
      ],
      colors: ['#3b82f6', '#10b981', '#ef4444', '#f59e0b']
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
        const categoryName = this.x;
        let formattedValue;
        
        if (categoryName === 'Active Banks') {
          formattedValue = Highcharts.numberFormat(this.y, 0);
        } else {
          formattedValue = Highcharts.numberFormat(this.y, 0);
        }
        
        return `<div style="padding: 8px;">
          <div style="font-weight: 600; margin-bottom: 4px; color: ${this.color}">${categoryName}</div>
          <div style="display: flex; justify-content: space-between; gap: 20px;">
            <span>Value:</span>
            <span style="font-weight: 600;">${formattedValue}</span>
          </div>
        </div>`;
      },
      useHTML: true,
      shadow: true,
      borderWidth: 1
    },
    responsive: {
      rules: [{
        condition: {
          maxWidth: 600
        },
        chartOptions: {
          chart: {
            marginLeft: 60,
            marginRight: 20,
            marginTop: 40,
            marginBottom: 60
          },
          xAxis: {
            labels: {
              style: {
                fontSize: '9px'
              },
              y: 20
            }
          },
          yAxis: {
            labels: {
              style: {
                fontSize: '9px'
              }
            }
          },
          title: {
            style: {
              fontSize: '16px'
            }
          },
          plotOptions: {
            column: {
              depth: 15,
              dataLabels: {
                style: {
                  fontSize: '9px'
                }
              }
            }
          }
        }
      }]
    }
  }), [chartData]);

  if (isLoading) {
    return (
      <motion.div 
        className="bg-white rounded-xl p-6 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-48 mb-8"></div>
          <div className="h-80 bg-gray-100 rounded-lg"></div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="bg-white rounded-xl p-6 shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <HighchartsReact
        highcharts={Highcharts}
        options={chartOptions}
        containerProps={{
          style: { width: '100%', height: '400px' }
        }}
      />
    </motion.div>
  );
};

export default React.memo(TransactionAnalyticsChart);
