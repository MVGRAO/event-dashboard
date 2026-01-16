"use client";

import { QueryClient, QueryClientProvider as TanStackQueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState } from 'react';

/**
 * React Query Configuration
 * Sets up the QueryClient and exports the provider wrapper
 */

export function QueryClientProvider({ children }: { children: ReactNode }) {
    const [queryClient] = useState(() => new QueryClient({
        defaultOptions: {
            queries: {
                // Data is considered fresh for 1 minute
                staleTime: 60 * 1000,
                // Retry failed queries once
                retry: 1,
                // Disable window focus refetching for better DX during development
                refetchOnWindowFocus: false,
            },
        },
    }));

    return (
        <TanStackQueryClientProvider client= { queryClient } >
        { children }
        </TanStackQueryClientProvider>
  );
}
