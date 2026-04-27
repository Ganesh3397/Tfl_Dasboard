import React, { useMemo } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import highcharts3d from 'highcharts/highcharts-3d';
import { motion } from 'framer-motion';

// Initialize 3D module
if (typeof highcharts3d === 'function') {
  highcharts3d(Highcharts);
}

const TransactionAnalyticsChart = ({ data = {}, isLoading = false }) => {
  const defaultData = {
    totalTxn: 750000,
    totalSuccessTxn: 100000,
    totalFailureTxn: 50000,
    activeBanks: 14
  };

  const chartData = useMemo(() => ({
    ...data
  }), [data]);

  // Calculate dynamic Y-axis range - ensure all values are numeric
  const dataValues = [
    Number(chartData.totalTxn) || 0,
    Number(chartData.totalSuccessTxn) || 0,
    Number(chartData.totalFailureTxn) || 0
  ];
  const maxValue = Math.max(...dataValues);
  const yAxisMin = 0;
  const yAxisMax = Math.max(100000, Math.ceil((maxValue * 1.2) / 50000) * 50000); // Minimum 100k, 50k intervals

  const chartOptions = useMemo(() => ({
    chart: {
      type: 'column',
      backgroundColor: 'transparent',
      style: {
        fontFamily: 'Inter, system-ui, sans-serif'
      },
      marginTop: 60,
      marginBottom: 90,
      marginLeft: 140,
      marginRight: 60,
      options3d: {
        enabled: true,
        alpha: 10,
        beta: 0,
        depth: 50,
        viewDistance: 25
      },
      events: {
        load: function() {
          const chart = this;
          const renderer = chart.renderer;
          
          // Get axis positions
          const xAxis = chart.xAxis[0];
          const yAxis = chart.yAxis[0];
          const plotLeft = chart.plotLeft;
          const plotTop = chart.plotTop;
          const plotWidth = chart.plotWidth;
          const plotHeight = chart.plotHeight;
          
          // Origin point (where X and Y axes meet)
          const originX = plotLeft;
          const originY = plotTop + plotHeight;
          
          // X-axis end point
          const xAxisEndX = plotLeft + plotWidth;
          const xAxisEndY = originY;
          
          // Y-axis top point  
          const yAxisTopX = originX;
          const yAxisTopY = plotTop;
          
          // Draw main X-axis line from origin
          renderer.path([
            'M', originX, originY,
            'L', xAxisEndX + 5, xAxisEndY
          ])
          .attr({
            'stroke': '#000000',
            'stroke-width': 1,
            'zIndex': 100
          })
          .add();
          
          // Draw main Y-axis line from origin
          renderer.path([
            'M', originX, originY,
            'L', yAxisTopX, yAxisTopY - 5
          ])
          .attr({
            'stroke': '#000000',
            'stroke-width': 1,
            'zIndex': 100
          })
          .add();
          
          // X-axis arrowhead at end
          renderer.path([
            'M', xAxisEndX + 5, xAxisEndY,
            'L', xAxisEndX - 3, xAxisEndY - 4,
            'L', xAxisEndX - 3, xAxisEndY + 4,
            'Z'
          ])
          .attr({
            fill: '#000000',
            'zIndex': 100
          })
          .add();
          
          // Y-axis arrowhead at top
          renderer.path([
            'M', yAxisTopX, yAxisTopY - 5,
            'L', yAxisTopX - 4, yAxisTopY + 2,
            'L', yAxisTopX + 4, yAxisTopY + 2,
            'Z'
          ])
          .attr({
            fill: '#000000',
            'zIndex': 100
          })
          .add();
        }
      }
    },
    title: {
      text: 'Transaction Analytics',
      y: 22,
      style: {
        color: '#1f2937',
<<<<<<< HEAD
        fontSize: '16px',
=======
        fontSize: '18px',
>>>>>>> 1f9fc485d41c0c6a880371094cc9e2162b079333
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
        depth: 50
      }
    },
    xAxis: {
      categories: ['Total Txn', 'Success Txn', 'Failure Txn'],
      labels: {
        style: {
          color: '#374151',
          fontSize: '11px',
          fontWeight: '500',
          textOverflow: 'none'
        },
        y: 25,
        rotation: 0,
        textAlign: 'center',
        autoRotation: false
      },
      lineColor: 'transparent',
      lineWidth: 0,
      tickWidth: 0,
      gridLineWidth: 0,
      opposite: false,
      title: {
        text: null
      }
    },
    yAxis: {
      min: yAxisMin,
      max: yAxisMax,
      tickPositions: (() => {
        const positions = [];
        const interval = 50000;
        for (let i = 0; i <= yAxisMax; i += interval) {
          positions.push(i);
        }
        return positions;
      })(),
      labels: {
        style: {
          color: '#374151',
          fontSize: '12px',
          whiteSpace: 'nowrap'
        },
        formatter: function() {
          return this.value.toLocaleString();
        },
        x: -10,
        align: 'right'
      },
      lineColor: 'transparent',
      lineWidth: 0,
      tickWidth: 0,
      gridLineWidth: 0,
      opposite: false,
      title: {
        text: null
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
        }
      ],
      colors: ['#3b82f6', '#10b981', '#ef4444']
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
                fontSize: '11px',
                whiteSpace: 'nowrap'
              },
              y: 25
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
              fontSize: '16px',
              fontWeight: '600'
            }
          },
          plotOptions: {
            column: {
              depth: 25,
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
  }), [chartData, yAxisMin, yAxisMax]);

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
          <div className="h-80 bg-gray-100 rounded-lg"></div>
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
          style: { width: '100%', height: '400px' }
        }}
      />
    </motion.div>
  );
};

export default React.memo(TransactionAnalyticsChart);
