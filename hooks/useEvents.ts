import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchEvents, createEvent } from '@/lib/api';
import { CreateEventInput, Event } from '@/types';

/**
 * Hooks for managing Events
 */

export const useEvents = () => {
    return useQuery({
        queryKey: ['events'],
        queryFn: fetchEvents,
    });
};

export const useCreateEvent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateEventInput) => createEvent(data),
        onSuccess: (newEvent) => {
            // Invalidate events list to refetch
            queryClient.invalidateQueries({ queryKey: ['events'] });

            // Optionally update the cache directly if we wanted to avoid a refetch
            // queryClient.setQueryData<ApiListResponse<Event>>(['events'], (old) => ...)
        },
    });
};
