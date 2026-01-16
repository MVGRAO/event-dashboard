import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchEvents, createEvent } from '@/lib/api';
import { CreateEventInput } from '@/types';
import { useToast } from '@/components/ToastProvider';
import { getErrorMessage } from '@/lib/errors';

/**
 * Hooks for managing Events
 */

export const useEvents = () => {
    const { showToast } = useToast();

    return useQuery({
        queryKey: ['events'],
        queryFn: fetchEvents,
        onError: (error) => {
            showToast({
                title: 'Unable to load events',
                description: getErrorMessage(error),
                variant: 'error',
            });
        },
    });
};

export const useCreateEvent = () => {
    const { showToast } = useToast();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateEventInput) => createEvent(data),
        onSuccess: (newEvent) => {
            // Invalidate events list to refetch
            queryClient.invalidateQueries({ queryKey: ['events'] });

            // Optionally update the cache directly if we wanted to avoid a refetch
            // queryClient.setQueryData<ApiListResponse<Event>>(['events'], (old) => ...)
        },
        onError: (error) => {
            showToast({
                title: 'Event could not be created',
                description: getErrorMessage(error),
                variant: 'error',
            });
        },
    });
};
