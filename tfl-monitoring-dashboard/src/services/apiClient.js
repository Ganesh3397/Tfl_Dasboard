/**
 * Enhanced API Client for TFL Monitoring Dashboard
 * Provides unified interface for all API calls with intelligent fallback to mock data
 * Supports TFL-specific endpoints, security compliance, and error handling
 */

import { API_CONFIG, API_ENDPOINTS, buildCompleteURL, isDevelopment } from '../config/apiConfig';
import { mockDataService } from './mockDataService';
import { checkBackendHealth, classifyError } from '../utils/backendHealthCheck';
import { 
  maskAccountNumber, 
  maskRRN, 
  maskMobileNumber, 
  maskEmail, 
  maskCardNumber, 
  maskPAN 
} from '../utils/dataMasking';
import { 
  tokenService, 
  securityMiddleware, 
  auditService, 
  initializeSecurity 
} from '../utils/securityService';

// Initialize security features on module load
initializeSecurity();

// Cache for backend health status
let healthCache = {
  lastCheck: 0,
  isHealthy: false,
  checkInterval: 30000 // 30 seconds
};

// Request cache for reducing duplicate calls
const requestCache = new Map();
const CACHE_TTL = 5000; // 5 seconds

/**
 * Check if backend is available (with caching)
 */
const isBackendAvailable = async () => {
  const now = Date.now();
  
  // Use cached result if recent
  if (healthCache.lastCheck && (now - healthCache.lastCheck) < healthCache.checkInterval) {
    return healthCache.isHealthy;
  }
  
  try {
    const healthResults = await checkBackendHealth();
    const healthyServices = Object.values(healthResults).filter(r => r.status === 'HEALTHY').length;
    
    healthCache.isHealthy = healthyServices > 0;
    healthCache.lastCheck = now;
    
    return healthCache.isHealthy;
  } catch (error) {
    healthCache.isHealthy = false;
    healthCache.lastCheck = now;
    return false;
  }
};

/**
 * Generate cache key for requests
 */
const getCacheKey = (url, options) => {
  return `${url}:${JSON.stringify(options)}`;
};

/**
 * Get cached response or null
 */
const getCachedResponse = (cacheKey) => {
  const cached = requestCache.get(cacheKey);
  if (cached && (Date.now() - cached.timestamp) < CACHE_TTL) {
    return cached.data;
  }
  requestCache.delete(cacheKey);
  return null;
};

/**
 * Cache response
 */
const setCachedResponse = (cacheKey, data) => {
  requestCache.set(cacheKey, {
    data,
    timestamp: Date.now()
  });
};

/**
 * Enhanced fetch with retry logic
 */
const fetchWithRetry = async (url, options, retryCount = 0) => {
  try {
    const response = await fetch(url, {
      ...options,
      signal: AbortSignal.timeout(API_CONFIG.timeouts.default)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response;
  } catch (error) {
    if (retryCount < API_CONFIG.retry.maxAttempts && 
        (error.name === 'TypeError' || error.name === 'TimeoutError')) {
      
      const delay = API_CONFIG.retry.delay * Math.pow(API_CONFIG.retry.backoffFactor, retryCount);
      await new Promise(resolve => setTimeout(resolve, delay));
      
      return fetchWithRetry(url, options, retryCount + 1);
    }
    
    throw error;
  }
};

/**
 * Apply data masking to sensitive fields as per TFL compliance
 */
const applyDataMasking = (data) => {
  if (!data || typeof data !== 'object') return data;
  
  const maskingFields = API_CONFIG.security.dataMasking.fields;
  const maskedData = JSON.parse(JSON.stringify(data)); // Deep clone
  
  const maskValue = (key, value) => {
    if (!value || typeof value !== 'string') return value;
    
    switch (key.toLowerCase()) {
      case 'accountnumber':
      case 'account':
        return maskAccountNumber(value);
      case 'rrn':
        return maskRRN(value);
      case 'mobilenumber':
      case 'mobile':
      case 'phone':
        return maskMobileNumber(value);
      case 'email':
        return maskEmail(value);
      case 'cardnumber':
      case 'card':
        return maskCardNumber(value);
      case 'pan':
        return maskPAN(value);
      default:
        return value;
    }
  };
  
  const maskObject = (obj) => {
    if (Array.isArray(obj)) {
      return obj.map(item => maskObject(item));
    }
    
    if (obj && typeof obj === 'object') {
      const masked = {};
      for (const [key, value] of Object.entries(obj)) {
        if (maskingFields.some(field => key.toLowerCase().includes(field.toLowerCase()))) {
          masked[key] = maskValue(key, value);
        } else if (typeof value === 'object') {
          masked[key] = maskObject(value);
        } else {
          masked[key] = value;
        }
      }
      return masked;
    }
    
    return obj;
  };
  
  return maskObject(maskedData);
};

/**
 * Get enhanced authentication headers with TFL compliance and security
 */
const getAuthHeaders = () => {
  const token = tokenService.getToken();
  const headers = {
    'Content-Type': 'application/json',
    'X-TFL-Client-Version': '1.0.0',
    'X-TFL-Request-ID': `REQ${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
    'X-TFL-Timestamp': new Date().toISOString(),
    'X-TFL-Security-Level': API_CONFIG.security.requireAuth ? 'HIGH' : 'MEDIUM'
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
    headers['X-TFL-Auth-Token'] = token;
  }
  
  // Add environment-specific headers
  if (isDevelopment()) {
    headers['X-TFL-Environment'] = 'development';
  }
  
  // Add compliance headers
  headers['X-TFL-Data-Masking'] = API_CONFIG.security.dataMasking.enabled ? 'ENABLED' : 'DISABLED';
  headers['X-TFL-Audit-Required'] = 'TRUE';
  
  return headers;
};

/**
 * Main API request function with intelligent fallback and TFL compliance
 */
export const apiRequest = async (endpoint, options = {}) => {
  const {
    method = 'GET',
    params = {},
    data = null,
    useCache = false,
    fallbackToMock = true,
    mockDataGenerator = null,
    applyMasking = false,
    timeout = API_CONFIG.timeouts.default,
    skipSecurity = false,
    ...otherOptions
  } = options;

  // Log API request attempt
  auditService.logSecurityEvent('API_REQUEST_INITIATED', {
    endpoint,
    method,
    hasData: !!data,
    applyMasking
  });

  const url = buildCompleteURL(endpoint, {}, params);
  const cacheKey = getCacheKey(url, { method, data });

  // Check cache first
  if (useCache && method === 'GET') {
    const cached = getCachedResponse(cacheKey);
    if (cached) {
      const maskedData = applyMasking ? applyDataMasking(cached) : cached;
      auditService.logSecurityEvent('API_REQUEST_SERVED_FROM_CACHE', { endpoint });
      return { data: maskedData, cached: true, source: 'cache' };
    }
  }

  // Apply security middleware
  let requestConfig = { method, data, params, endpoint, url };
  if (!skipSecurity && API_CONFIG.security.requireAuth) {
    try {
      requestConfig = await securityMiddleware.beforeRequest(requestConfig);
    } catch (securityError) {
      auditService.logSecurityEvent('SECURITY_VALIDATION_FAILED', {
        endpoint,
        error: securityError.message
      });
      throw securityError;
    }
  }

  // Check if backend is available
  const backendAvailable = await isBackendAvailable();
  
  if (!backendAvailable && fallbackToMock) {
    console.warn(`🔄 Using mock data for ${endpoint} (backend unavailable)`);
    auditService.logSecurityEvent('API_FALLBACK_TO_MOCK', { endpoint, reason: 'backend_unavailable' });
    const mockData = mockDataGenerator ? mockDataGenerator() : mockDataService.getFallbackData(endpoint);
    const maskedData = applyMasking ? applyDataMasking(mockData) : mockData;
    return { data: maskedData, cached: false, source: 'mock' };
  }

  try {
    const requestOptions = {
      method: requestConfig.method || method,
      headers: getAuthHeaders(),
      signal: AbortSignal.timeout(timeout),
      ...otherOptions
    };

    if (requestConfig.data && method !== 'GET') {
      requestOptions.body = JSON.stringify(requestConfig.data);
    }

    const response = await fetchWithRetry(requestConfig.url || url, requestOptions);
    let responseData = await response.json();

    // Apply data masking if enabled
    if (applyMasking && API_CONFIG.security.dataMasking.enabled) {
      responseData = applyDataMasking(responseData);
    }

    // Apply security middleware after response
    await securityMiddleware.afterResponse(response, requestConfig);

    // Cache successful GET requests
    if (useCache && method === 'GET') {
      setCachedResponse(cacheKey, responseData);
    }

    auditService.logSecurityEvent('API_REQUEST_SUCCESS', {
      endpoint,
      status: response.status,
      source: 'api'
    });

    return {
      data: responseData,
      cached: false,
      source: 'api',
      status: response.status
    };

  } catch (error) {
    const errorInfo = classifyError(error, endpoint);
    
    console.error(`❌ API Error for ${endpoint}:`, errorInfo);
    
    // Log security event for API error
    auditService.logSecurityEvent('API_REQUEST_ERROR', {
      endpoint,
      error: error.message,
      errorType: errorInfo.type || 'unknown'
    });
    
    // Fallback to mock data if enabled and available
    if (fallbackToMock && mockDataGenerator) {
      console.warn(`🔄 Falling back to mock data for ${endpoint}`);
      auditService.logSecurityEvent('API_FALLBACK_TO_MOCK', { endpoint, reason: 'api_error' });
      const mockData = mockDataGenerator();
      const maskedData = applyMasking ? applyDataMasking(mockData) : mockData;
      return { data: maskedData, cached: false, source: 'fallback', error: errorInfo };
    }
    
    throw {
      ...errorInfo,
      originalError: error,
      endpoint,
      source: 'api'
    };
  }
};

/**
 * Enhanced API Service Methods organized by TFL features
 */
export const apiService = {
  // Health Check
  health: {
    check: () => apiRequest(API_ENDPOINTS.HEALTH.base, { useCache: true }),
    prometheus: () => apiRequest(API_ENDPOINTS.HEALTH.PROMETHEUS, { useCache: true }),
    grafana: () => apiRequest(API_ENDPOINTS.HEALTH.GRAFANA, { useCache: true }),
    elk: () => apiRequest(API_ENDPOINTS.HEALTH.ELK, { useCache: true }),
    npciConnectivity: () => apiRequest(API_ENDPOINTS.HEALTH.NPCI_CONNECTIVITY, { 
      useCache: true,
      timeout: API_CONFIG.timeouts.liveStream
    })
  },

  // Authentication
  auth: {
    login: (credentials) => apiRequest(API_ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      data: credentials,
      fallbackToMock: false,
      timeout: API_CONFIG.timeouts.default
    }),
    logout: () => apiRequest(API_ENDPOINTS.AUTH.LOGOUT, {
      method: 'POST',
      fallbackToMock: false
    }),
    refresh: () => apiRequest(API_ENDPOINTS.AUTH.REFRESH, {
      method: 'POST',
      fallbackToMock: false
    }),
    verify: () => apiRequest(API_ENDPOINTS.AUTH.VERIFY, {
      useCache: true,
      fallbackToMock: false
    })
  },

  // Executive Summary KPIs
  kpi: {
    getExecutiveSummary: () => apiRequest(API_ENDPOINTS.KPI.METRICS, {
      useCache: true,
      mockDataGenerator: mockDataService.getKPIMetrics,
      timeout: API_CONFIG.timeouts.default
    }),
    getSuccessRate: () => apiRequest(API_ENDPOINTS.KPI.SUCCESS_RATE, {
      useCache: true,
      mockDataGenerator: () => ({ value: 99.7, trend: 'stable' })
    }),
    getAverageTime: () => apiRequest(API_ENDPOINTS.KPI.AVG_TIME, {
      useCache: true,
      mockDataGenerator: () => ({ value: 0.85, unit: 'seconds' })
    }),
    getTotalTransactions: () => apiRequest(API_ENDPOINTS.KPI.TOTAL_TRANSACTIONS, {
      useCache: true,
      mockDataGenerator: () => ({ value: 1250000, trend: 'up' })
    }),
    getPendingTransactions: () => apiRequest(API_ENDPOINTS.KPI.PENDING_TRANSACTIONS, {
      useCache: true,
      mockDataGenerator: () => ({ value: 0.15, unit: '%' })
    }),
    getErrorRate: () => apiRequest(API_ENDPOINTS.KPI.ERROR_RATE, {
      useCache: true,
      mockDataGenerator: () => ({ value: 0.3, unit: '%' })
    }),
    getTimeoutRate: () => apiRequest(API_ENDPOINTS.KPI.TIMEOUT_RATE, {
      useCache: true,
      mockDataGenerator: () => ({ value: 0.1, unit: '%' })
    }),
    getRealtime: () => apiRequest(API_ENDPOINTS.KPI.REALTIME, {
      useCache: false,
      mockDataGenerator: mockDataService.getRealTimeKPI,
      timeout: API_CONFIG.timeouts.liveStream
    }),
    getHistorical: (params) => apiRequest(API_ENDPOINTS.KPI.HISTORICAL, {
      params,
      useCache: true,
      mockDataGenerator: () => mockDataService.getHistoricalKPI(params)
    }),
    getSLA: () => apiRequest(API_ENDPOINTS.KPI.SLA, {
      useCache: true,
      mockDataGenerator: mockDataService.getSLAData
    })
  },

  // Transaction Flow Matrix (BANL, IMPS, UPI)
  transactions: {
    getList: (params = {}) => apiRequest(API_ENDPOINTS.TRANSACTIONS.LIST, {
      params,
      useCache: true,
      applyMasking: true,
      mockDataGenerator: () => mockDataService.getTransactions(params)
    }),
    getLive: () => apiRequest(API_ENDPOINTS.TRANSACTIONS.LIVE, {
      useCache: false,
      applyMasking: true,
      mockDataGenerator: mockDataService.getLiveTransactions,
      timeout: API_CONFIG.timeouts.liveStream
    }),
    getLiveStream: () => apiRequest(API_ENDPOINTS.TRANSACTIONS.LIVE_STREAM, {
      useCache: false,
      applyMasking: true,
      timeout: API_CONFIG.timeouts.liveStream
    }),
    getById: (id) => apiRequest(API_ENDPOINTS.TRANSACTIONS.BY_ID(id), {
      useCache: true,
      applyMasking: true,
      mockDataGenerator: () => mockDataService.getTransactionById(id)
    }),
    getByRRN: (rrn) => apiRequest(API_ENDPOINTS.TRANSACTIONS.BY_RRN(rrn), {
      useCache: true,
      applyMasking: true,
      mockDataGenerator: () => mockDataService.getTransactionByRRN(rrn)
    }),
    getTrace: (id) => apiRequest(API_ENDPOINTS.TRANSACTIONS.TRACE(id), {
      useCache: true,
      mockDataGenerator: () => mockDataService.getTransactionTrace(id)
    }),
    getFlowMatrix: () => apiRequest(API_ENDPOINTS.TRANSACTIONS.FLOW_MATRIX, {
      useCache: true,
      mockDataGenerator: mockDataService.getFlowMatrix,
      timeout: API_CONFIG.timeouts.default
    }),
    getBANLMatrix: () => apiRequest(API_ENDPOINTS.TRANSACTIONS.BANL_MATRIX, {
      useCache: true,
      mockDataGenerator: () => mockDataService.getFlowMatrix()
    }),
    getIMPSMatrix: () => apiRequest(API_ENDPOINTS.TRANSACTIONS.IMPS_MATRIX, {
      useCache: true,
      mockDataGenerator: () => mockDataService.getFlowMatrix()
    }),
    getUPIMatrix: () => apiRequest(API_ENDPOINTS.TRANSACTIONS.UPI_MATRIX, {
      useCache: true,
      mockDataGenerator: () => mockDataService.getFlowMatrix()
    }),
    search: (query) => apiRequest(API_ENDPOINTS.TRANSACTIONS.SEARCH, {
      method: 'POST',
      data: query,
      applyMasking: true,
      mockDataGenerator: () => mockDataService.searchTransactions(query)
    }),
    export: (params) => apiRequest(API_ENDPOINTS.TRANSACTIONS.EXPORT, {
      method: 'POST',
      data: params,
      fallbackToMock: false
    })
  },

  // Failure Intelligence & Error Codes
  failureIntelligence: {
    getErrorCategories: () => apiRequest(API_ENDPOINTS.FAILURE_INTELLIGENCE.ERROR_CATEGORIES, {
      useCache: true,
      mockDataGenerator: () => mockDataService.getFailureIntelligence().errorCategories
    }),
    getTopErrorCodes: () => apiRequest(API_ENDPOINTS.FAILURE_INTELLIGENCE.TOP_ERROR_CODES, {
      useCache: true,
      mockDataGenerator: () => mockDataService.getFailureIntelligence().topFailureCodes
    }),
    getErrorAnalysis: () => apiRequest(API_ENDPOINTS.FAILURE_INTELLIGENCE.ERROR_ANALYSIS, {
      useCache: true,
      mockDataGenerator: () => ({ trends: [], insights: [] })
    }),
    getErrorTrends: (params) => apiRequest(API_ENDPOINTS.FAILURE_INTELLIGENCE.ERROR_TRENDS, {
      params,
      useCache: true,
      mockDataGenerator: () => ({ data: [] })
    }),
    getErrorDetails: (code) => apiRequest(API_ENDPOINTS.FAILURE_INTELLIGENCE.ERROR_DETAILS(code), {
      useCache: true,
      mockDataGenerator: () => ({ code, description: 'Mock error details' })
    })
  },

  // Bank-wise Tenant View
  banks: {
    getList: () => apiRequest(API_ENDPOINTS.BANKS.LIST, {
      useCache: true,
      mockDataGenerator: mockDataService.getBanks
    }),
    getStatus: () => apiRequest(API_ENDPOINTS.BANKS.STATUS, {
      useCache: true,
      mockDataGenerator: mockDataService.getBankStatus
    }),
    getMetrics: (bankId) => apiRequest(API_ENDPOINTS.BANKS.METRICS(bankId), {
      useCache: true,
      mockDataGenerator: () => mockDataService.getBankMetrics(bankId)
    }),
    getTenantData: (bankId) => apiRequest(API_ENDPOINTS.BANKS.TENANT_DATA(bankId), {
      useCache: true,
      mockDataGenerator: () => mockDataService.getTenantData(bankId)
    }),
    getTenantView: () => apiRequest(API_ENDPOINTS.BANKS.TENANT_VIEW, {
      useCache: true,
      mockDataGenerator: mockDataService.getBanks
    }),
    getConnectivity: () => apiRequest(API_ENDPOINTS.BANKS.CONNECTIVITY, {
      useCache: true,
      mockDataGenerator: () => ({ status: 'healthy', banks: [] })
    }),
    getBankSummary: (bankId) => apiRequest(API_ENDPOINTS.BANKS.BANK_SUMMARY(bankId), {
      useCache: true,
      mockDataGenerator: () => mockDataService.getBankMetrics(bankId)
    })
  },

  // NPCI Connectivity Health Checks
  npci: {
    getStatus: () => apiRequest(API_ENDPOINTS.NPCI.STATUS, {
      useCache: true,
      mockDataGenerator: mockDataService.getNPCISTatus,
      timeout: API_CONFIG.timeouts.healthChecks
    }),
    getHistory: (params) => apiRequest(API_ENDPOINTS.NPCI.HISTORY, {
      params,
      useCache: true,
      mockDataGenerator: () => mockDataService.getNPCIHistory(params)
    }),
    getHealth: () => apiRequest(API_ENDPOINTS.NPCI.HEALTH, {
      useCache: true,
      mockDataGenerator: mockDataService.getNPCIHealth,
      timeout: API_CONFIG.timeouts.healthChecks
    }),
    getMetrics: () => apiRequest(API_ENDPOINTS.NPCI.METRICS, {
      useCache: true,
      mockDataGenerator: mockDataService.getNPCIHealth
    }),
    getAlerts: () => apiRequest(API_ENDPOINTS.NPCI.ALERTS, {
      useCache: false,
      mockDataGenerator: () => ({ alerts: [] })
    }),
    getConnectivityCheck: () => apiRequest(API_ENDPOINTS.NPCI.CONNECTIVITY_CHECK, {
      useCache: false,
      timeout: API_CONFIG.timeouts.healthChecks
    }),
    getHeartbeat: () => apiRequest(API_ENDPOINTS.NPCI.HEARTBEAT, {
      useCache: false,
      timeout: API_CONFIG.timeouts.healthChecks
    }),
    getSocketStatus: () => apiRequest(API_ENDPOINTS.NPCI.SOCKET_STATUS, {
      useCache: false,
      timeout: API_CONFIG.timeouts.liveStream
    }),
    getTLSHandshake: () => apiRequest(API_ENDPOINTS.NPCI.TLS_HANDSHAKE, {
      useCache: false,
      timeout: API_CONFIG.timeouts.healthChecks
    }),
    getPacketLoss: () => apiRequest(API_ENDPOINTS.NPCI.PACKET_LOSS, {
      useCache: false,
      timeout: API_CONFIG.timeouts.healthChecks
    }),
    getRTTMetrics: () => apiRequest(API_ENDPOINTS.NPCI.RTT_METRICS, {
      useCache: false,
      timeout: API_CONFIG.timeouts.healthChecks
    })
  },

  // Alerts
  alerts: {
    getList: (params = {}) => apiRequest(API_ENDPOINTS.ALERTS.LIST, {
      params,
      useCache: true,
      mockDataGenerator: () => mockDataService.getAlerts(params)
    }),
    getActive: () => apiRequest(API_ENDPOINTS.ALERTS.ACTIVE, {
      useCache: false,
      mockDataGenerator: mockDataService.getActiveAlerts,
      timeout: API_CONFIG.timeouts.alerts
    }),
    getHistory: (params) => apiRequest(API_ENDPOINTS.ALERTS.HISTORY, {
      params,
      useCache: true,
      mockDataGenerator: () => mockDataService.getAlertHistory(params)
    }),
    acknowledge: (id) => apiRequest(API_ENDPOINTS.ALERTS.ACKNOWLEDGE(id), {
      method: 'POST',
      fallbackToMock: false
    }),
    resolve: (id) => apiRequest(API_ENDPOINTS.ALERTS.RESOLVE(id), {
      method: 'POST',
      fallbackToMock: false
    })
  },

  // Logs
  logs: {
    getList: (params = {}) => apiRequest(API_ENDPOINTS.LOGS.LIST, {
      params,
      useCache: true,
      mockDataGenerator: () => mockDataService.getLogs(params)
    }),
    search: (query) => apiRequest(API_ENDPOINTS.LOGS.SEARCH, {
      method: 'POST',
      data: query,
      mockDataGenerator: () => mockDataService.searchLogs(query)
    }),
    getByCorrelation: (key) => apiRequest(API_ENDPOINTS.LOGS.BY_CORRELATION(key), {
      useCache: true,
      mockDataGenerator: () => mockDataService.getLogsByCorrelation(key)
    })
  }
};

// Export the main apiRequest function for custom calls
export default apiRequest;
