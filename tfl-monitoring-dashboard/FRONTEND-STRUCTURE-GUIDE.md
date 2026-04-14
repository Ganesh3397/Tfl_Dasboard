# Frontend Structure Guide - TFL Monitoring Dashboard

## Overview

This guide explains the new frontend structure designed to handle backend connectivity issues, provide robust error handling, and enable seamless switching between mock data and real APIs.

## 🏗️ Folder Structure

```
src/
├── config/
│   └── apiConfig.js           # Centralized API configuration and endpoints
├── services/
│   ├── apiClient.js           # Main API client with error handling & fallback
│   ├── mockDataService.js     # Comprehensive mock data service
│   └── websocketService.js    # WebSocket service (existing)
├── hooks/
│   ├── useApiCall.js          # Custom hook for API calls with loading states
│   └── useDashboardData.js    # Existing dashboard data hook
├── components/
│   ├── ErrorBoundary.jsx      # React error boundary
│   ├── ErrorDisplay.jsx       # Consistent error display components
│   ├── LoadingSpinner.jsx     # Loading state components
│   └── KPICardsUpdated.jsx    # Example updated component
├── utils/
│   └── backendHealthCheck.js  # Backend health monitoring utility
└── context/
    └── AuthContext.jsx        # Authentication context (existing)
```

## 🔧 Core Components

### 1. API Configuration (`src/config/apiConfig.js`)

**Purpose**: Centralized configuration for all API endpoints and environment settings.

**Key Features**:
- Environment-based URL configuration
- Centralized endpoint definitions
- URL building utilities
- Timeout and retry configuration

**Usage**:
```javascript
import { API_ENDPOINTS, buildCompleteURL } from '../config/apiConfig';

// Get endpoint URL with parameters
const url = buildCompleteURL(API_ENDPOINTS.TRANSACTIONS.LIST, {}, { page: 1, limit: 20 });
```

### 2. API Client (`src/services/apiClient.js`)

**Purpose**: Main API service with intelligent fallback and error handling.

**Key Features**:
- Automatic backend health checking
- Intelligent fallback to mock data
- Request caching
- Retry logic with exponential backoff
- Comprehensive error classification

**Usage**:
```javascript
import { apiService } from '../services/apiClient';

// Simple API call with automatic fallback
const result = await apiService.kpi.getMetrics();

// Advanced usage with custom options
const transactions = await apiRequest(API_ENDPOINTS.TRANSACTIONS.LIST, {
  params: { page: 1, limit: 20 },
  useCache: true,
  fallbackToMock: true,
  mockDataGenerator: () => mockDataService.getTransactions()
});
```

### 3. Mock Data Service (`src/services/mockDataService.js`)

**Purpose**: Provides realistic mock data for all API endpoints.

**Key Features**:
- Realistic data generation
- Consistent data structure
- Parameter-based responses
- All endpoints covered

**Usage**:
```javascript
import { mockDataService } from '../services/mockDataService';

// Get mock data directly
const mockKPI = mockDataService.getKPIMetrics();
const mockTransactions = mockDataService.getTransactions({ limit: 50 });
```

### 4. API Hooks (`src/hooks/useApiCall.js`)

**Purpose**: Custom React hooks for API state management.

**Key Features**:
- Loading states
- Error handling
- Data caching
- Automatic retry
- Pagination support
- Real-time polling

**Usage**:
```javascript
import { useApiCall, usePaginatedApi, useRealTimeApi } from '../hooks/useApiCall';

// Basic API call
const { data, loading, error, refetch } = useApiCall(
  () => apiService.kpi.getMetrics(),
  { immediate: true, retryCount: 2 }
);

// Paginated API call
const { data, page, nextPage, prevPage } = usePaginatedApi(
  (params) => apiService.transactions.getList(params),
  { pageSize: 20 }
);

// Real-time API call
const { data, isPolling, startPolling } = useRealTimeApi(
  () => apiService.kpi.getRealtime(),
  { interval: 5000 }
);
```

### 5. Error Handling Components

**ErrorBoundary**: Catches React errors and displays fallback UI
**ErrorDisplay**: Consistent error display with retry options
**LoadingSpinner**: Various loading state components

## 🚀 Implementation Steps

### Step 1: Update Environment Configuration

1. Copy `.env.updated` to `.env`
2. Update with your actual backend URLs
3. Configure mock data settings

```bash
cp .env.updated .env
```

### Step 2: Update App.jsx with Error Boundary

```jsx
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AuthenticatedApp />
      </AuthProvider>
    </ErrorBoundary>
  );
}
```

### Step 3: Update Components to Use New API Service

**Before (old approach)**:
```jsx
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);

useEffect(() => {
  setLoading(true);
  fetch('/api/kpi')
    .then(res => res.json())
    .then(data => setData(data))
    .catch(err => console.error(err))
    .finally(() => setLoading(false));
}, []);
```

**After (new approach)**:
```jsx
import { useApiCall } from '../hooks/useApiCall';
import { apiService } from '../services/apiClient';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorDisplay } from '../components/ErrorDisplay';

const { data, loading, error, refetch } = useApiCall(
  () => apiService.kpi.getMetrics(),
  { immediate: true, retryCount: 2 }
);

if (loading) return <LoadingSpinner />;
if (error) return <ErrorDisplay error={error} onRetry={refetch} />;
// Render component with data
```

### Step 4: Add Loading and Error States

Wrap your components with proper loading and error handling:

```jsx
const MyComponent = () => {
  const { data, loading, error, source, refetch } = useApiCall(apiCall);

  if (loading && !data) {
    return <LoadingCard />;
  }

  if (error) {
    return (
      <ErrorDisplay
        error={error}
        onRetry={refetch}
        showDetails={import.meta.env.DEV}
      />
    );
  }

  return (
    <div>
      {/* Your component content */}
      {source && (
        <div className="text-xs text-gray-500">
          Data source: {source}
        </div>
      )}
    </div>
  );
};
```

## 🔧 Configuration Options

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Main API base URL | `http://localhost:8080/api` |
| `VITE_USE_MOCK_DATA` | Force mock data mode | `false` |
| `VITE_ENABLE_FALLBACK` | Enable automatic fallback | `true` |
| `VITE_API_TIMEOUT` | Request timeout (ms) | `30000` |
| `VITE_API_RETRY_ATTEMPTS` | Max retry attempts | `3` |
| `VITE_CACHE_ENABLED` | Enable request caching | `true` |
| `VITE_CACHE_TTL` | Cache TTL (ms) | `300000` |

### API Client Options

```javascript
const options = {
  method: 'GET',              // HTTP method
  params: {},                 // Query parameters
  data: null,                 // Request body
  useCache: false,            // Enable caching
  fallbackToMock: true,       // Enable fallback
  mockDataGenerator: null,    // Custom mock data function
  retryCount: 0,              // Custom retry count
  timeout: 30000              // Custom timeout
};
```

## 🐛 Error Handling

### Error Types

1. **NETWORK_ERROR**: Backend unreachable
2. **AUTH_ERROR**: Authentication failed
3. **ENDPOINT_NOT_FOUND**: 404 errors
4. **UNKNOWN_ERROR**: Other errors

### Error Response Structure

```javascript
{
  message: "Backend service unavailable",
  type: "NETWORK_ERROR",
  severity: "HIGH",
  endpoint: "/api/kpi/metrics",
  suggestion: "Check if backend service is running",
  originalError: Error,
  source: "api"
}
```

### Error Display Options

```jsx
// Inline error (compact)
<ErrorDisplay error={error} variant="inline" />

// Full error display
<ErrorDisplay 
  error={error} 
  onRetry={refetch}
  showDetails={true}
/>

// Network error banner
<NetworkErrorBanner error={error} onRetry={refetch} />
```

## 🔄 Mock Data vs Real API

### Automatic Switching

The system automatically switches between mock data and real API based on:

1. Backend health check results
2. `VITE_USE_MOCK_DATA` environment variable
3. Individual request failures

### Manual Control

```javascript
// Force mock data
const result = await apiService.kpi.getMetrics({ 
  useMockData: true 
});

// Disable fallback
const result = await apiService.kpi.getMetrics({ 
  fallbackToMock: false 
});
```

### Data Source Indicators

The system provides data source information:

- `api`: Real API response
- `mock`: Mock data (backend unavailable)
- `cache`: Cached response
- `fallback`: Fallback after API failure

## 📊 Performance Optimization

### Request Caching

```javascript
// Enable caching for GET requests
const { data } = useApiCall(
  () => apiService.kpi.getMetrics(),
  { useCache: true }
);
```

### Real-time Updates

```javascript
// Poll for updates every 5 seconds
const { data, isPolling } = useRealTimeApi(
  () => apiService.kpi.getRealtime(),
  { interval: 5000, enabled: true }
);
```

### Pagination

```javascript
// Built-in pagination support
const { 
  data, 
  page, 
  nextPage, 
  prevPage, 
  hasNextPage 
} = usePaginatedApi(
  (params) => apiService.transactions.getList(params),
  { pageSize: 20 }
);
```

## 🧪 Testing

### Mock Data Testing

```javascript
// Test with mock data
import { mockDataService } from '../services/mockDataService';

const mockKPI = mockDataService.getKPIMetrics();
console.log(mockKPI);
```

### Error Simulation

```javascript
// Simulate API errors for testing
const { data, error } = useApiCall(
  () => apiService.kpi.getMetrics(),
  { 
    // This will trigger fallback to mock data
    mockDataGenerator: () => mockDataService.getKPIMetrics() 
  }
);
```

## 📝 Best Practices

### 1. Always Handle Loading and Error States

```jsx
const { data, loading, error } = useApiCall(apiCall);

if (loading) return <LoadingSpinner />;
if (error) return <ErrorDisplay error={error} />;
if (!data) return <div>No data available</div>;
```

### 2. Use Appropriate Data Source Indicators

```jsx
{source && (
  <div className="text-xs text-gray-500">
    Data source: {source}
    {source === 'mock' && ' (Backend unavailable)'}
  </div>
)}
```

### 3. Implement Retry Logic

```jsx
const { refetch } = useApiCall(apiCall, { retryCount: 2 });

// In your error display
<ErrorDisplay error={error} onRetry={refetch} />
```

### 4. Cache Appropriate Requests

```jsx
// Cache KPI data (changes infrequently)
const kpiData = useApiCall(
  () => apiService.kpi.getMetrics(),
  { useCache: true }
);

// Don't cache real-time data
const realtimeData = useApiCall(
  () => apiService.kpi.getRealtime(),
  { useCache: false }
);
```

### 5. Use Error Boundaries

```jsx
// Wrap your app with error boundary
<ErrorBoundary>
  <App />
</ErrorBoundary>

// Wrap individual components
<ErrorBoundary fallbackMessage="Failed to load dashboard">
  <Dashboard />
</ErrorBoundary>
```

## 🔍 Debugging

### Enable Debug Mode

```javascript
// In .env
VITE_LOG_LEVEL=debug
VITE_SHOW_ERROR_DETAILS=true
```

### Console Logging

The system provides detailed console logs:

- Backend health check results
- API request/response details
- Fallback activation
- Error classification

### Development Error Details

In development mode, error displays include:
- Full error objects
- Component stack traces
- Request/response details

## 🚀 Production Deployment

### Environment Configuration

```bash
# Production .env
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_USE_MOCK_DATA=false
VITE_ENABLE_FALLBACK=false
VITE_LOG_LEVEL=error
VITE_SHOW_ERROR_DETAILS=false
```

### Performance Considerations

1. Disable detailed error logging in production
2. Set appropriate cache TTL
3. Configure timeouts based on your backend performance
4. Monitor fallback usage to identify backend issues

## 📚 Migration Guide

### From Old API Service

1. Replace direct fetch calls with `apiService`
2. Add loading and error states
3. Implement retry logic
4. Add data source indicators

### Component Migration Checklist

- [ ] Import new hooks and services
- [ ] Replace useState/useEffect with useApiCall
- [ ] Add loading states
- [ ] Add error handling
- [ ] Add retry functionality
- [ ] Add data source indicators
- [ ] Test with mock data
- [ ] Test with real backend

This structure ensures your frontend is robust, handles backend issues gracefully, and provides excellent user experience even when the backend is unavailable.
