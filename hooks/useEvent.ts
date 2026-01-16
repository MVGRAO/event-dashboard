import { useQuery } from '@tanstack/react-query';
import { fetchEvent } from '@/lib/api';

/**
 * Hooks for fetching a single Event
 */

export const useEvent = (id: string) => {
    return useQuery({
        queryKey: ['events', id],
        queryFn: () => fetchEvent(id),
        enabled: !!id, // Only run if ID is provided
    });
};
