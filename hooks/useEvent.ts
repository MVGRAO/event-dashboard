import { useQuery } from '@tanstack/react-query';
import { fetchEvent } from '@/lib/api';
import { useToast } from '@/components/ToastProvider';
import { getErrorMessage } from '@/lib/errors';

/**
 * Hooks for fetching a single Event
 */

export const useEvent = (id: string) => {
    const { showToast } = useToast();

    return useQuery({
        queryKey: ['events', id],
        queryFn: () => fetchEvent(id),
        enabled: !!id, // Only run if ID is provided
        onError: (error) => {
            showToast({
                title: 'Unable to load event details',
                description: getErrorMessage(error),
                variant: 'error',
            });
        },
    });
};
