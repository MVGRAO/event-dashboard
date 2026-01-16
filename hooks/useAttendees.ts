import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchAttendees, createAttendee } from '@/lib/api';
import { CreateAttendeeInput, Attendee, ApiListResponse, Event, ApiResponse } from '@/types';
import { useToast } from '@/components/ToastProvider';
import { getErrorMessage } from '@/lib/errors';

/**
 * Hooks for managing Attendees with Optimistic Updates
 */

export const useAttendees = (eventId: string) => {
    const { showToast } = useToast();

    return useQuery({
        queryKey: ['attendees', eventId],
        queryFn: () => fetchAttendees(eventId),
        enabled: !!eventId,
        onError: (error) => {
            showToast({
                title: 'Unable to load attendees',
                description: getErrorMessage(error),
                variant: 'error',
            });
        },
    });
};

export const useCreateAttendee = (eventId: string) => {
    const { showToast } = useToast();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateAttendeeInput) => createAttendee(eventId, data),

        // When mutation is called:
        onMutate: async (newAttendeeData) => {
            // 1. Cancel any outgoing refetches so they don't overwrite our optimistic update
            await queryClient.cancelQueries({ queryKey: ['attendees', eventId] });
            await queryClient.cancelQueries({ queryKey: ['events', eventId] });

            // 2. Snapshot the previous value
            const previousAttendees = queryClient.getQueryData<ApiListResponse<Attendee>>(['attendees', eventId]);
            const previousEvent = queryClient.getQueryData<ApiResponse<Event>>(['events', eventId]);

            // 3. Optimistically update local cache

            // Add temporary attendee to list
            if (previousAttendees) {
                queryClient.setQueryData<ApiListResponse<Attendee>>(['attendees', eventId], (old) => ({
                    ...old!,
                    data: [
                        {
                            id: 'temp-' + Math.random(),
                            eventId,
                            name: newAttendeeData.name,
                            email: newAttendeeData.email,
                            registeredAt: new Date().toISOString(),
                        },
                        ...(old?.data || [])
                    ],
                    total: (old?.total || 0) + 1
                }));
            }

            // Increment attendee count on event details
            if (previousEvent) {
                queryClient.setQueryData<ApiResponse<Event>>(['events', eventId], (old) => ({
                    ...old!,
                    data: {
                        ...old!.data,
                        attendeeCount: (old!.data.attendeeCount || 0) + 1
                    }
                }));
            }

            // Return context with snapshots to rollback if needed
            return { previousAttendees, previousEvent };
        },

        // If mutation fails:
        onError: (err, newAttendee, context) => {
            if (context?.previousAttendees) {
                queryClient.setQueryData(['attendees', eventId], context.previousAttendees);
            }
            if (context?.previousEvent) {
                queryClient.setQueryData(['events', eventId], context.previousEvent);
            }

            showToast({
                title: 'Attendee could not be added',
                description: getErrorMessage(err),
                variant: 'error',
            });
        },

        // Always refetch after error or success:
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['attendees', eventId] });
            queryClient.invalidateQueries({ queryKey: ['events', eventId] });
            // Also invalidate list in case capacity info is shown there
            queryClient.invalidateQueries({ queryKey: ['events'] });
        },
    });
};
