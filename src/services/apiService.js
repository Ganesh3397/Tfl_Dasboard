/**
 * API Service - Centralized API client for external integrations
 * 
 * This service provides:
 * - Grafana integration for embedded dashboards
 * - API client configuration
 * - Service factory for monitoring tools
 */

/**
 * Grafana Service - Mock implementation for Grafana dashboard integration
 * Provides URL generation for embedded Grafana dashboards
 */
export const grafanaService = {
  /**
   * Get the base URL for Grafana instance
   * @returns {string} Grafana base URL
   */
  getBaseUrl: () => {
    return import.meta.env.VITE_GRAFANA_URL || 'http://localhost:3000';
  },

  /**
   * Generate embedded dashboard URL with query parameters
   * @param {string} dashboardId - Dashboard UID
   * @param {object} variables - Query variables (from, to, refresh, etc.)
   * @returns {string} Full embed URL
   */
  getEmbeddedDashboardUrl: (dashboardId, variables = {}) => {
    const baseUrl = grafanaService.getBaseUrl();
    const params = new URLSearchParams({
      ...variables,
      kiosk: 'tv', // TV mode for embedded view
    });
    return `${baseUrl}/d/${dashboardId}?${params.toString()}`;
  },

  /**
   * Get dashboard URLs map for quick access
   * @returns {object} Map of dashboard keys to URLs
   */
  getDashboardUrls: () => {
    const baseUrl = grafanaService.getBaseUrl();
    return {
      'tfl-overview': `${baseUrl}/d/tfl-overview`,
      'tfl-banl': `${baseUrl}/d/tfl-banl`,
      'tfl-imps': `${baseUrl}/d/tfl-imps`,
      'tfl-upi': `${baseUrl}/d/tfl-upi`,
      'tfl-npci': `${baseUrl}/d/tfl-npci`,
      'tfl-errors': `${baseUrl}/d/tfl-errors`,
    };
  },
};

/**
 * Default export - API service factory
 */
const apiService = {
  grafana: grafanaService,
};

export default apiService;
