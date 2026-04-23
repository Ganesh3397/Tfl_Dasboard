// Mock API service for Transaction Analytics data
// In production, replace with actual API endpoints

class AnalyticsService {
  constructor() {
    this.baseURL = import.meta.env.VITE_API_BASE_URL || '/api';
    this.useMockData = true; // Set to false when using real API
  }

  // Simulate API delay
  delay(ms = 500) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Generate realistic mock data with variations
  generateMockData(bankCode = 'ALL') {
    const baseValues = {
      ALL: { totalTxn: 750000, successTxn: 100000, failureTxn: 50000, banks: 14 },
      HDFC: { totalTxn: 120000, successTxn: 115000, failureTxn: 5000, banks: 1 },
      ICICI: { totalTxn: 98000, successTxn: 95000, failureTxn: 3000, banks: 1 },
      SBI: { totalTxn: 145000, successTxn: 140000, failureTxn: 5000, banks: 1 },
      PNB: { totalTxn: 76000, successTxn: 73000, failureTxn: 3000, banks: 1 },
      AXIS: { totalTxn: 89000, successTxn: 86000, failureTxn: 3000, banks: 1 },
      KOTAK: { totalTxn: 65000, successTxn: 63000, failureTxn: 2000, banks: 1 },
      BOI: { totalTxn: 54000, successTxn: 52000, failureTxn: 2000, banks: 1 },
      ANR: { totalTxn: 23000, successTxn: 22000, failureTxn: 1000, banks: 1 }
    };

    const base = baseValues[bankCode] || baseValues.ALL;
    
    // Add some random variation (±10%)
    const variation = 0.9 + Math.random() * 0.2;
    
    return {
      totalTxn: Math.floor(base.totalTxn * variation),
      totalSuccessTxn: Math.floor(base.successTxn * variation),
      totalFailureTxn: Math.floor(base.failureTxn * variation),
      activeBanks: base.banks,
      timestamp: new Date().toISOString(),
      bankCode: bankCode
    };
  }

  // Fetch transaction analytics data
  async getTransactionAnalytics(params = {}) {
    const { bankCode = 'ALL', dateRange = 'today' } = params;

    if (this.useMockData) {
      await this.delay(800); // Simulate network delay
      
      const data = this.generateMockData(bankCode);
      
      return {
        success: true,
        data: data,
        message: 'Data fetched successfully'
      };
    }

    // Real API call (when useMockData is false)
    try {
      const response = await fetch(`${this.baseURL}/analytics/transactions`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        params: {
          bankCode,
          dateRange
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return {
        success: true,
        data: result.data,
        message: result.message || 'Data fetched successfully'
      };
    } catch (error) {
      console.error('Analytics API Error:', error);
      return {
        success: false,
        error: error.message,
        message: 'Failed to fetch analytics data'
      };
    }
  }

  // Fetch historical data for trends
  async getHistoricalAnalytics(params = {}) {
    const { bankCode = 'ALL', days = 7 } = params;

    if (this.useMockData) {
      await this.delay(600);
      
      const historicalData = [];
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        historicalData.push({
          date: date.toISOString().split('T')[0],
          ...this.generateMockData(bankCode)
        });
      }

      return {
        success: true,
        data: historicalData,
        message: 'Historical data fetched successfully'
      };
    }

    // Real API implementation here
    try {
      const response = await fetch(`${this.baseURL}/analytics/transactions/historical`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        params: {
          bankCode,
          days
        }
      });

      const result = await response.json();
      return {
        success: true,
        data: result.data,
        message: result.message || 'Historical data fetched successfully'
      };
    } catch (error) {
      console.error('Historical Analytics API Error:', error);
      return {
        success: false,
        error: error.message,
        message: 'Failed to fetch historical data'
      };
    }
  }

  // Export analytics data
  async exportAnalyticsData(params = {}) {
    const { bankCode = 'ALL', format = 'excel', dateRange = 'today' } = params;

    if (this.useMockData) {
      await this.delay(1200);
      
      const data = this.generateMockData(bankCode);
      
      return {
        success: true,
        data: {
          downloadUrl: '#mock-download-url',
          filename: `analytics_${bankCode}_${new Date().toISOString().split('T')[0]}.${format === 'excel' ? 'xlsx' : 'csv'}`,
          size: '2.4 MB'
        },
        message: 'Export generated successfully'
      };
    }

    // Real API implementation
    try {
      const response = await fetch(`${this.baseURL}/analytics/export`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify({
          bankCode,
          format,
          dateRange
        })
      });

      const result = await response.json();
      return {
        success: true,
        data: result.data,
        message: result.message || 'Export generated successfully'
      };
    } catch (error) {
      console.error('Export API Error:', error);
      return {
        success: false,
        error: error.message,
        message: 'Failed to export data'
      };
    }
  }
}

// Create singleton instance
const analyticsService = new AnalyticsService();

export default analyticsService;
