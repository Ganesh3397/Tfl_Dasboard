# Analytics Feature Integration Guide

## Overview

This document provides instructions for integrating the 3D Transaction Analytics feature into an existing React web application. The feature includes:

- **Generate Graph Button**: Triggers a modal popup
- **3D Bar Chart**: Interactive Highcharts 3D visualization
- **Modal Component**: Smooth open/close transitions
- **Mock API Service**: Scalable data fetching architecture
- **Responsive Design**: Mobile-friendly layout

## Files Created

### 1. Chart Component
- **Path**: `src/components/charts/TransactionAnalyticsChart.jsx`
- **Purpose**: 3D bar chart using Highcharts with animations and tooltips
- **Features**: 
  - 3D visualization with depth and perspective
  - Gradient colors for visual appeal
  - Responsive design
  - Loading states
  - Interactive tooltips

### 2. Modal Component
- **Path**: `src/components/ui/AnalyticsModal.jsx`
- **Purpose**: Reusable modal with smooth transitions
- **Features**:
  - Framer Motion animations
  - Backdrop click to close
  - Escape key support
  - Loading states
  - Responsive design

### 3. API Service
- **Path**: `src/services/analyticsService.js`
- **Purpose**: Mock API service with production-ready structure
- **Features**:
  - Mock data generation with realistic variations
  - Easy switch to real API endpoints
  - Error handling and fallbacks
  - Historical data support
  - Export functionality

### 4. Integration
- **Path**: `src/components/pages/ExecutiveSummary.jsx` (Modified)
- **Purpose**: Added Generate Graph button and modal integration

## Integration Steps

### Step 1: Dependencies

Ensure your project has these dependencies:

```bash
npm install highcharts highcharts-react-official highcharts/highcharts-3d framer-motion lucide-react
```

### Step 2: Copy Components

Copy the following files to your project:

1. `src/components/charts/TransactionAnalyticsChart.jsx`
2. `src/components/ui/AnalyticsModal.jsx`
3. `src/services/analyticsService.js`

### Step 3: Import Components

In your target component (e.g., Dashboard, Analytics page):

```jsx
import AnalyticsModal from '../ui/AnalyticsModal';
import TransactionAnalyticsChart from '../charts/TransactionAnalyticsChart';
import analyticsService from '../../services/analyticsService';
import { BarChart3 } from 'lucide-react';
```

### Step 4: Add State Management

```jsx
const [isAnalyticsModalOpen, setIsAnalyticsModalOpen] = useState(false);
const [analyticsData, setAnalyticsData] = useState(null);
const [isAnalyticsLoading, setIsAnalyticsLoading] = useState(false);
```

### Step 5: Add Generate Graph Handler

```jsx
const handleGenerateGraph = async () => {
  setIsAnalyticsLoading(true);
  setIsAnalyticsModalOpen(true);
  
  try {
    const result = await analyticsService.getTransactionAnalytics({
      bankCode: selectedBank?.toUpperCase() || 'ALL',
      dateRange: 'today'
    });
    
    if (result.success) {
      setAnalyticsData(result.data);
    } else {
      // Handle error with fallback data
      setAnalyticsData(getFallbackData());
    }
  } catch (error) {
    console.error('Error fetching analytics:', error);
    setAnalyticsData(getFallbackData());
  } finally {
    setIsAnalyticsLoading(false);
  }
};
```

### Step 6: Add Button to UI

```jsx
<motion.button
  whileHover={{ scale: 1.02 }} 
  whileTap={{ scale: 0.98 }}
  onClick={handleGenerateGraph}
  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-xs font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg"
>
  <BarChart3 className="w-4 h-4" /> Generate Graph
</motion.button>
```

### Step 7: Add Modal Component

```jsx
<AnalyticsModal
  isOpen={isAnalyticsModalOpen}
  onClose={() => setIsAnalyticsModalOpen(false)}
  title="Transaction Analytics"
  isLoading={isAnalyticsLoading}
>
  <TransactionAnalyticsChart 
    data={analyticsData}
    isLoading={isAnalyticsLoading}
  />
</AnalyticsModal>
```

## Customization Options

### Chart Customization

Modify `TransactionAnalyticsChart.jsx`:

```jsx
// Change colors
colors: ['#your-color-1', '#your-color-2', '#your-color-3', '#your-color-4']

// Adjust 3D perspective
options3d: {
  enabled: true,
  alpha: 15,  // Vertical rotation
  beta: 15,   // Horizontal rotation
  depth: 50,  // Bar depth
  viewDistance: 25
}

// Modify Y-axis range
yAxis: {
  min: 0,
  max: 800000,  // Adjust based on your data
}
```

### Modal Customization

Modify `AnalyticsModal.jsx`:

```jsx
// Change animation
transition={{ 
  type: "spring",
  stiffness: 300,  // Adjust for bounciness
  damping: 30     // Adjust for smoothness
}}

// Modify styling
className="w-full max-w-5xl"  // Adjust max width
```

### API Service Configuration

Modify `analyticsService.js`:

```javascript
// Switch to real API
constructor() {
  this.useMockData = false;  // Set to false for production
  this.baseURL = 'https://your-api-endpoint.com';
}
```

## Data Structure

### Expected Data Format

```javascript
{
  totalTxn: 750000,
  totalSuccessTxn: 100000,
  totalFailureTxn: 50000,
  activeBanks: 14
}
```

### API Response Format

```javascript
{
  success: true,
  data: {
    totalTxn: 750000,
    totalSuccessTxn: 100000,
    totalFailureTxn: 50000,
    activeBanks: 14,
    timestamp: "2026-04-21T10:30:00.000Z",
    bankCode: "ALL"
  },
  message: "Data fetched successfully"
}
```

## Production Deployment

### 1. Environment Variables

Create `.env.production`:

```
VITE_API_BASE_URL=https://your-production-api.com
```

### 2. API Integration

Update `analyticsService.js`:

```javascript
// Replace mock data with real API calls
async getTransactionAnalytics(params) {
  const response = await fetch(`${this.baseURL}/analytics/transactions`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getAuthToken()}`
    }
  });
  return await response.json();
}
```

### 3. Error Handling

Implement proper error boundaries and loading states:

```jsx
<ErrorBoundary>
  <AnalyticsModal
    isOpen={isAnalyticsModalOpen}
    onClose={() => setIsAnalyticsModalOpen(false)}
    title="Transaction Analytics"
    isLoading={isAnalyticsLoading}
  >
    <TransactionAnalyticsChart 
      data={analyticsData}
      isLoading={isAnalyticsLoading}
    />
  </AnalyticsModal>
</ErrorBoundary>
```

## Troubleshooting

### Common Issues

1. **Chart not rendering**: Ensure Highcharts 3D module is properly imported
2. **Modal not opening**: Check state management and event handlers
3. **Data not loading**: Verify API service configuration and network requests
4. **Styling issues**: Ensure Tailwind CSS is properly configured

### Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support
- **IE11**: Not supported (requires polyfills)

## Performance Considerations

1. **Lazy Loading**: Consider lazy loading the chart component
2. **Data Caching**: Implement caching for API responses
3. **Debouncing**: Add debouncing for frequent API calls
4. **Bundle Size**: Highcharts adds ~200KB to bundle size

## Security Notes

1. **API Authentication**: Always use proper authentication for API calls
2. **Data Validation**: Validate API responses before using
3. **XSS Protection**: Sanitize any user inputs in tooltips
4. **CSRF Protection**: Include CSRF tokens in API requests

## Support

For issues related to:
- **Highcharts**: https://www.highcharts.com/support
- **Framer Motion**: https://www.framer.com/motion/support
- **React**: https://reactjs.org/community/support.html

---

*This feature was built with React 19, Highcharts 12.6.0, Framer Motion 12.34.2, and Tailwind CSS 3.4.19*
