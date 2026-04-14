# API Integration Guide

This guide explains how to use the centralized backend configuration system in your TFL Monitoring Dashboard.

## 📁 File Structure

```
src/
├── config/
│   └── apiConfig.js          # Centralized API configuration
├── services/
│   ├── apiService.js         # Main API service
│   └── websocketService.js   # WebSocket service
├── hooks/
│   └── useApi.js           # React hooks for API
└── utils/
    └── apiExample.js        # Usage examples
```

## 🚀 Quick Start

### 1. Environment Setup

Create your environment files:

**Development (`.env.development`):**
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_WS_URL=ws://localhost:8080/ws
VITE_ENABLE_API_LOGGING=true
```

**Production (`.env.production`):**
```env
VITE_API_BASE_URL=https://api.tflmonitoring.com/api
VITE_WS_URL=wss://api.tflmonitoring.com/ws
VITE_ENABLE_API_LOGGING=false
```

### 2. Basic Usage

```javascript
import api from './services/apiService';

// Get KPI data
const kpis = await api.kpi.getMetrics({
  timeRange: '24h',
  granularity: '1h'
});

// Get transaction by RRN
const transaction = await api.transactions.getByRRN('123456789012');

// Create alert rule
const rule = await api.alerts.createRule({
  name: 'High Latency Alert',
  condition: 'latency > 3000',
  severity: 'high'
});
```

### 3. React Hook Usage

```javascript
import { useKPIs, useTransactions } from './hooks/useApi';

function Dashboard() {
  const { kpis, loading, error, refetch } = useKPIs({
    timeRange: '24h'
  });

  const { transactions } = useTransactions({
    page: 1,
    limit: 50
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>KPIs: {kpis?.successRate}%</h1>
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}
```

## 📡 Available Endpoints

### KPI Data
```javascript
api.kpi.getMetrics(params)     // Get KPI metrics
api.kpi.getRealtime()         // Get real-time KPIs
api.kpi.getHistorical(params)  // Get historical KPIs
api.kpi.getSLA()              // Get SLA configuration
api.kpi.getPerformance(params) // Get performance metrics
```

### Transactions
```javascript
api.transactions.getList(params)     // Get transaction list
api.transactions.getLive(params)      // Get live transactions
api.transactions.getById(id)          // Get transaction by ID
api.transactions.getByRRN(rrn)       // Get transaction by RRN
api.transactions.getTrace(id)         // Get transaction trace
api.transactions.getFlowMatrix()      // Get flow matrix
api.transactions.search(params)       // Search transactions
api.transactions.export(params)      // Export transactions
```

### Alerts
```javascript
api.alerts.getList(params)           // Get alerts list
api.alerts.getActive()               // Get active alerts
api.alerts.getHistory(params)        // Get alert history
api.alerts.createRule(rule)          // Create alert rule
api.alerts.updateRule(id, rule)      // Update alert rule
api.alerts.deleteRule(id)           // Delete alert rule
api.alerts.getRules()               // Get alert rules
api.alerts.acknowledge(id)          // Acknowledge alert
api.alerts.resolve(id)              // Resolve alert
```

### Logs
```javascript
api.logs.getList(params)             // Get logs list
api.logs.search(params)              // Search logs
api.logs.getByCorrelation(key)       // Get logs by correlation key
api.logs.getByRRN(rrn)              // Get logs by RRN
api.logs.getByUTR(utr)               // Get logs by UTR
api.logs.getByTxnId(txnId)         // Get logs by transaction ID
api.logs.getAggregation(params)       // Get log aggregation
api.logs.export(params)              // Export logs
```

### NPCI Connectivity
```javascript
api.npci.getStatus()                 // Get NPCI status
api.npci.getHistory(params)          // Get NPCI history
api.npci.getHealth()                 // Get NPCI health
api.npci.getMetrics(params)          // Get NPCI metrics
api.npci.getAlerts()                // Get NPCI alerts
```

### Banks
```javascript
api.banks.getList()                  // Get banks list
api.banks.getStatus()                // Get banks status
api.banks.getMetrics(bankId, params) // Get bank metrics
api.banks.getTenantData(bankId)      // Get bank tenant data
api.banks.getConnectivity()          // Get bank connectivity
```

### SLA Configuration
```javascript
api.sla.getConfig()                 // Get SLA configuration
api.sla.getRules()                  // Get SLA rules
api.sla.updateRule(id, rule)        // Update SLA rule
api.sla.getBreaches(params)         // Get SLA breaches
api.sla.getReport(params)           // Get SLA report
api.sla.getThresholds()             // Get SLA thresholds
```

### Compliance & Audit
```javascript
api.compliance.getControls()         // Get compliance controls
api.compliance.getAuditLogs(params)  // Get audit logs
api.compliance.getReports()          // Get compliance reports
api.compliance.getStatus()            // Get compliance status
```

### Export
```javascript
api.export.csv(params)               // Export to CSV
api.export.excel(params)             // Export to Excel
api.export.pdf(params)               // Export to PDF
api.export.json(params)              // Export to JSON
```

### Configuration
```javascript
api.config.getGlobal()               // Get global configuration
api.config.getUser()                 // Get user configuration
api.config.getDashboard()            // Get dashboard configuration
api.config.getRefreshRates()         // Get refresh rates
```

## 🔧 Configuration Options

### Environment Variables
- `VITE_API_BASE_URL`: Base API URL
- `VITE_WS_URL`: WebSocket URL
- `VITE_ENABLE_API_LOGGING`: Enable API logging
- `VITE_ENABLE_MOCK_DATA`: Enable mock data
- `VITE_ENABLE_HEALTH_CHECK`: Enable health checks

### Timeouts (milliseconds)
- Default: 30 seconds
- Upload: 5 minutes
- Download: 10 minutes
- WebSocket: 10 seconds

### Retry Configuration
- Max attempts: 3
- Initial delay: 1 second
- Backoff factor: 2

## 🔄 WebSocket Integration

```javascript
import wsService from './services/websocketService';

// Connect to WebSocket
wsService.connect();

// Subscribe to events
wsService.subscribe('kpi_update', (data) => {
  console.log('KPI updated:', data);
});

wsService.subscribe('transaction_alert', (alert) => {
  console.log('New alert:', alert);
});

// Send messages
wsService.send('subscribe', { type: 'kpi_updates' });

// Check connection status
const isConnected = wsService.isConnected();
const status = wsService.getStatus();

// Disconnect
wsService.disconnect();
```

## 🎯 Best Practices

### 1. Error Handling
```javascript
try {
  const data = await api.kpi.getMetrics();
} catch (error) {
  if (error.message.includes('401')) {
    // Handle authentication error
  } else if (error.message.includes('500')) {
    // Handle server error
  }
}
```

### 2. Loading States
```javascript
const { data, loading, error } = useKPIs();

if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} />;
return <DataComponent data={data} />;
```

### 3. Pagination
```javascript
const [page, setPage] = useState(1);
const { transactions, refetch } = useTransactions({
  page,
  limit: 20
});

const loadMore = () => {
  setPage(prev => prev + 1);
};
```

### 4. Real-time Updates
```javascript
useEffect(() => {
  wsService.subscribe('kpi_update', handleKPIUpdate);
  return () => wsService.unsubscribe('kpi_update', handleKPIUpdate);
}, []);
```

## 🐛 Debugging

### Enable API Logging
Set `VITE_ENABLE_API_LOGGING=true` in your environment file to see detailed API logs in console.

### Health Check
```javascript
import { useHealthCheck } from './hooks/useApi';

const { health } = useHealthCheck();
console.log('Backend health:', health);
```

### Network Tab
Check browser's Network tab to see actual HTTP requests and responses.

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm run preview
```

The API configuration will automatically switch based on environment mode.

## 📝 Migration Guide

### From Old API Service
1. Replace direct fetch calls with `api.service.method()`
2. Update environment variables
3. Use React hooks for better state management
4. Add error handling and loading states

### Example Migration
**Before:**
```javascript
const response = await fetch('/api/kpi/metrics');
const data = await response.json();
```

**After:**
```javascript
const data = await api.kpi.getMetrics();
```

## 🔗 Additional Resources

- [API Configuration](./src/config/apiConfig.js)
- [Usage Examples](./src/utils/apiExample.js)
- [React Hooks](./src/hooks/useApi.js)
- [WebSocket Service](./src/services/websocketService.js)
