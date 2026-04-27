import axios from 'axios';

// Use proxy for development to avoid CORS
const LOKI_URL = import.meta.env.DEV ? '/loki-api' : (import.meta.env.VITE_LOKI_URL || 'http://192.168.0.130:3100');

/**
 * Execute a LogQL query against Loki
 * @param {string} query - LogQL query string
 * @param {number} time - Unix timestamp for the query (optional, defaults to now)
 * @param {string} limit - Maximum number of results (optional)
 * @returns {Promise<number>} Query result value
 */
export const queryLoki = async (query, time = null, limit = 100) => {
  try {
    const params = { query, limit };
    if (time) params.time = time;

    const response = await axios.get(`${LOKI_URL}/loki/api/v1/query`, {
      params,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log('Loki response:', response.data);

    if (response.data && response.data.data && response.data.data.result) {
      const result = response.data.data.result[0];
      if (result && result.value && result.value[1]) {
        return parseFloat(result.value[1]);
      }
    }
    return 0;
  } catch (error) {
    console.error('Loki query error:', error);
    throw new Error(`Failed to query Loki: ${error.message}`);
  }
};

/**
 * Execute a range query against Loki
 * @param {string} query - LogQL query string
 * @param {number} start - Start time in nanoseconds since epoch
 * @param {number} end - End time in nanoseconds since epoch
 * @param {string} step - Resolution step (e.g., '1h', '5m')
 * @returns {Promise<Array>} Array of time-series data points
 */
export const queryLokiRange = async (query, start, end, step = '1h') => {
  try {
    const response = await axios.get(`${LOKI_URL}/loki/api/v1/query_range`, {
      params: { query, start, end, step },
      headers: {
        'Content-Type': 'application/json'
      }
    });

    

    if (response.data && response.data.data && response.data.data.result) {
      const result = response.data.data.result[0];
      if (result && result.values) {
        return result.values.map(([timestamp, value]) => ({
          timestamp: parseInt(timestamp) / 1000000, // Convert nanoseconds to milliseconds
          value: parseFloat(value)
        }));
      }


    }
    return [];
  } catch (error) {
    console.error('Loki range query error:', error);
    throw new Error(`Failed to query Loki range: ${error.message}`);
  }
};


/**
 * Fetch executive summary metrics from Loki
 * @param {string} date - Date in YYYY-MM-DD format
 * @param {string} bankCode - Bank code (e.g., 'ALL', 'ANR', 'HDFC')
 * @returns {Promise<Object>} Executive summary metrics
 */
export const fetchExecutiveSummaryFromLoki = async (date, bankCode = 'ALL') => {
  try {
    console.log('Fetching Loki data for bank:', bankCode, 'date:', date);

    // Build bank filter
    const bankFilter = bankCode === 'ALL' ? '.*' : bankCode;

    // LogQL queries for each metric - using backslash escapes for resp filter
    const queries = {
      totalTransactions: `sum(count_over_time({job="banl",bank=~"${bankFilter}"}|="Sending request to NPCI"[24h]))`,
      successCount: `sum(count_over_time({job="banl",bank=~"${bankFilter}"}|="resp=\\"SUCCESS\\""[24h]))`,
      failedCount: `sum(count_over_time({job="banl",bank=~"${bankFilter}"}|="resp=\\"FAILURE\\""[24h]))`,
    };
    console.log(queries.failedCount);

    // Query for active banks - count distinct bank values
    const activeBanksQuery = `count(count_over_time({job="banl"}[24h]))`;

    // Execute all queries in parallel without time parameter (uses "now")
    const [totalTransactions, successCount, failedCount, activeBanks] = await Promise.all([
      queryLoki(queries.totalTransactions),
      queryLoki(queries.successCount),
      queryLoki(queries.failedCount),
      queryLoki(activeBanksQuery),
    ]);

    console.log("failed count=",failedCount)
    console.log("success count=",successCount)
    console.log("total count=",totalTransactions)

    // Calculate derived metrics
    const total = totalTransactions || 0;
    const success = successCount || 0;
    const failed = failedCount || 0;
    const successRate = total > 0 ? (success / total) * 100 : 0;
    const failureRate = total > 0 ? (failed / total) * 100 : 0;

    const executiveSummary = {
      totalTransactions: Math.round(total),
      successCount: Math.round(success),
      failedCount: Math.round(failed),
      successRate: parseFloat(successRate.toFixed(2)),
      failureRate: parseFloat(failureRate.toFixed(2)),
      avgResponseTime: 0, // Would need a separate query for response time
      totalTps: 0, // Would need a separate query for TPS
      activeBanks: bankCode === 'ALL' ? Math.round(activeBanks || 0) : 1, // Use actual Loki count for ALL banks
      sparklineData: {
        totalTransactions: [],
        successCount: [],
        failedCount: [],
        activeBanks: []
      }
    };

    console.log('Loki response:', executiveSummary);
    return executiveSummary;
  } catch (error) {
    console.error('Loki fetch error:', error);
    throw new Error('Failed to fetch data from Loki');
  }
};

/**
 * Fetch historical data from Loki for Excel download
 * @param {string} startDate - Start date in YYYY-MM-DD format
 * @param {string} endDate - End date in YYYY-MM-DD format
 * @param {string} bankCode - Bank code
 * @returns {Promise<Array>} Array of daily metrics
 */
export const fetchHistoricalDataFromLoki = async (startDate, endDate, bankCode = 'ALL') => {
  const bankFilter = bankCode === 'ALL' ? '.*' : bankCode;
  const data = [];

  const start = new Date(startDate);
  const end = new Date(endDate);

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];
    try {
      const dayData = await fetchExecutiveSummaryFromLoki(dateStr, bankCode);
      data.push({
        date: dateStr,
        ...dayData
      });
    } catch (error) {
      console.error(`Failed to fetch data for ${dateStr}:`, error);
    }
  }

  return data;
};
