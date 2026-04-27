import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Create a client with optimized defaults for dashboard data
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data stays fresh for 30 seconds
      staleTime: 1000 * 30,
      // Cache data for 5 minutes
      gcTime: 1000 * 60 * 5,
      // Retry failed requests 1 time
      retry: 1,
      // Refetch on window focus (good for dashboard updates)
      refetchOnWindowFocus: true,
    },
  },
});

/**
 * QueryProvider - Wraps app with TanStack Query
 * Provides caching, background refetching, and deduplication
 * No UI changes - just better data management
 */
export const QueryProvider = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

export { queryClient };
