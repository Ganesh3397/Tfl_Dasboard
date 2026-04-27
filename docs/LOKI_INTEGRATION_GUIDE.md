<!-- # Loki Integration Guide

This guide explains how to integrate Loki direct queries into the TFL Dashboard application to fetch executive summary metrics.

## Overview

The Loki integration allows fetching transaction metrics directly from Loki using LogQL queries, bypassing the need for Grafana API calls. This approach is useful when you have direct access to Loki and want to query log data for metrics.

## Architecture

```
React Component (ExecutiveSummary.jsx)
    ↓
Loki Service (lokiService.js)
    ↓
Vite Proxy (vite.config.js) - bypasses CORS in development
    ↓
Loki Server (http://192.168.0.126:3100)
```

## Files Created/Modified

### 1. New File: `src/services/lokiService.js`

This is the main service file that handles all Loki queries.

**Key Functions:**

- `queryLoki(query, time, limit)` - Execute instant LogQL queries
- `queryLokiRange(query, start, end, step)` - Execute range queries for time-series data
- `fetchExecutiveSummaryFromLoki(date, bankCode)` - Fetch executive summary metrics
- `fetchHistoricalDataFromLoki(startDate, endDate, bankCode)` - Fetch historical data for Excel export

### 2. Modified: `.env.development`

Add the Loki URL:
```env
VITE_LOKI_URL=http://192.168.0.126:3100
```

### 3. Modified: `vite.config.js`

Add Loki proxy to bypass CORS:
```javascript
proxy: {
  '/loki-api': {
    target: 'http://192.168.0.126:3100',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/loki-api/, ''),
    configure: (proxy, options) => {
      proxy.on('error', (err) => {
        console.log('Loki proxy error', err);
      });
      proxy.on('proxyReq', (proxyReq, req, res) => {
        console.log('Sending Loki request to target:', req.method, req.url);
      });
    }
  }
}
```

### 4. Modified: `src/components/pages/ExecutiveSummary.jsx`

Add import:
```javascript
import { fetchExecutiveSummaryFromLoki, fetchHistoricalDataFromLoki } from '../../services/lokiService';
```

Add flag:
```javascript
const USE_LOKI = true;
```

Add Loki data fetching in `fetchDashboardData` useEffect:
```javascript
if (USE_LOKI) {
  try {
    console.log('Fetching Loki data for bank:', selectedBank, 'date:', formatDateForInput(reportDate));
    const data = await fetchExecutiveSummaryFromLoki(
      formatDateForInput(reportDate),
      selectedBank
    );
    console.log('Loki response:', data);
    setExecutiveData(data);
    
    // Set sparklines (static for real data)
    setLiveSparklines({
      totalTransactions: generateSparklineData(data.totalTransactions, 0.08),
      successCount: generateSparklineData(data.successCount, 0.06),
      failedCount: generateSparklineData(data.failedCount, 0.15),
      activeBanks: generateSparklineData(data.activeBanks, 0.05),
    });
  } catch (err) {
    console.error("Loki Error:", err);
    setError("Failed to load data from Loki.");
    setExecutiveData(STATIC_MOCK_DATA);
  } finally {
    setIsLoading(false);
  }
  return;
}
```

## Adding New LogQL Queries

### Step 1: Define the Query in `lokiService.js`

In the `fetchExecutiveSummaryFromLoki` function, add your query to the `queries` object:

```javascript
const queries = {
  totalTransactions: `sum(count_over_time({job="banl",bank=~"${bankFilter}"}|="Sending request to NPCI"[24h]))`,
  successCount: `sum(count_over_time({job="banl",bank=~"${bankFilter}"}|="resp=\\"SUCCESS\\""[24h]))`,
  failedCount: `sum(count_over_time({job="banl",bank=~"${bankFilter}"}|="resp!=\\"SUCCESS\\""[24h]))`,
  
  // Add your new query here
  avgResponseTime: `avg_over_time({job="banl",bank=~"${bankFilter}"}|="response_time"[24h])`,
  totalTps: `sum(rate({job="banl",bank=~"${bankFilter}"}[5m]))`,
};
```

### Step 2: Execute the Query

Add it to the `Promise.all` array:

```javascript
const [totalTransactions, successCount, failedCount, avgResponseTime, totalTps] = await Promise.all([
  queryLoki(queries.totalTransactions),
  queryLoki(queries.successCount),
  queryLoki(queries.failedCount),
  queryLoki(queries.avgResponseTime),  // New query
  queryLoki(queries.totalTps),          // New query
]);
```

### Step 3: Update the Response Object

Add the new metric to the `executiveSummary` object:

```javascript
const executiveSummary = {
  totalTransactions: Math.round(total),
  successCount: Math.round(success),
  failedCount: Math.round(failed),
  successRate: parseFloat(successRate.toFixed(2)),
  failureRate: parseFloat(failureRate.toFixed(2)),
  avgResponseTime: Math.round(avgResponseTime || 0),  // New metric
  totalTps: Math.round(totalTps || 0),                // New metric
  activeBanks: bankCode === 'ALL' ? 16 : 1,
  sparklineData: {
    totalTransactions: [],
    successCount: [],
    failedCount: [],
    activeBanks: []
  }
};
```

## Bank Filtering

The integration supports filtering by bank code using LogQL regex patterns:

### Bank Filter Logic

```javascript
const bankFilter = bankCode === 'ALL' ? '.*' : bankCode;
```

- **ALL banks**: `bank=~".*"` - matches any bank
- **Specific bank**: `bank=~"ANR"` - matches only ANR bank
- **Multiple banks**: `bank=~"ANR|HDFC|ICICI"` - matches multiple banks

### Available Bank Codes

```javascript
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
```

## LogQL Query Examples

### Total Transactions (Last 24h)
```javascript
sum(count_over_time({job="banl",bank=~"ANR"}|="Sending request to NPCI"[24h]))
```

### Success Count (Last 24h)
```javascript
sum(count_over_time({job="banl",bank=~"ANR"}|="resp=\"SUCCESS\""[24h]))
```

### Failed Count (Last 24h)
```javascript
sum(count_over_time({job="banl",bank=~"ANR"}|="resp!=\"SUCCESS\""[24h]))
```

### Average Response Time (Last 24h)
```javascript
avg_over_time({job="banl",bank=~"ANR"}|="response_time"[24h])
```

### Transactions Per Second (Rate over 5m)
```javascript
sum(rate({job="banl",bank=~"ANR"}[5m]))
```

## Time-Series Data (Sparklines)

To fetch time-series data for sparklines, use the `queryLokiRange` function:

```javascript
// Calculate time range for the entire day
const startDate = new Date(date + 'T00:00:00.000Z');
const endDate = new Date(date + 'T23:59:59.999Z');

const startNs = startDate.getTime() * 1000000; // Convert to nanoseconds
const endNs = endDate.getTime() * 1000000;

// Fetch sparkline data with 1-hour resolution
const sparklineData = await queryLokiRange(
  queries.totalTransactions,
  startNs,
  endNs,
  '1h'
);
```

The result is an array of objects:
```javascript
[
  { timestamp: 1713940800000, value: 1500 },
  { timestamp: 1713944400000, value: 1600 },
  ...
]
```

## Environment Configuration

### Development (`.env.development`)
```env
VITE_LOKI_URL=http://192.168.0.126:3100
```

### Production (`.env.production`)
```env
VITE_LOKI_URL=https://your-loki-server.com
```

The service automatically uses the Vite proxy (`/loki-api`) in development to bypass CORS, and uses the direct URL in production.

## Troubleshooting

### CORS Errors
If you see CORS errors in development:
1. Ensure the Vite proxy is configured in `vite.config.js`
2. Restart the dev server after modifying `vite.config.js`
3. Check that the proxy target URL is correct

### 400 Bad Request Errors
If Loki returns 400 errors:
1. Check the LogQL query syntax
2. Verify the query works in the Loki UI first
3. Ensure proper escaping of quotes in JavaScript strings:
   - Use `\\"` for literal backslash-quote
   - Example: `|="resp=\\"SUCCESS\\""`

### No Data Returned
If queries return 0 or null:
1. Check if logs exist for the time range
2. Verify the job and bank labels match your Loki data
3. Try the query in the Loki UI to verify it returns results

### Connection Refused
If you see connection refused errors:
1. Verify Loki is running at the specified URL
2. Check firewall settings
3. Ensure the Loki URL in `.env.development` is correct

## Switching Between Data Sources

You can easily switch between different data sources using flags in `ExecutiveSummary.jsx`:

```javascript
const USE_MOCK_DATA = false;      // Use mock data
const USE_GRAFANA = false;        // Use Grafana API
const USE_PUBLIC_DASHBOARD = false; // Use public dashboard iframe
const USE_LOKI = true;            // Use Loki direct queries
```

## Performance Considerations

1. **Parallel Queries**: The service uses `Promise.all` to execute queries in parallel for better performance
2. **Caching**: Consider adding caching for frequently accessed data
3. **Time Range**: Adjust the `[24h]` range based on your data freshness requirements
4. **Query Complexity**: Keep LogQL queries simple to avoid timeouts

## Testing

### Test Loki Connection
```javascript
import { queryLoki } from '../../services/lokiService';

const result = await queryLoki('sum(count_over_time({job="banl"}[1h]))');
console.log('Loki test result:', result);
```

### Test Bank Filtering
```javascript
import { fetchExecutiveSummaryFromLoki } from '../../services/lokiService';

const data = await fetchExecutiveSummaryFromLoki('2024-04-24', 'ANR');
console.log('ANR bank data:', data);
```

## Future Enhancements

1. **Real-time Updates**: Use WebSocket or polling for live data
2. **Advanced Metrics**: Add more LogQL queries for additional metrics
3. **Query Builder**: Create a UI for building custom LogQL queries
4. **Alerting**: Integrate Loki alerting rules
5. **Caching Layer**: Add Redis or in-memory caching for frequently accessed data -->
