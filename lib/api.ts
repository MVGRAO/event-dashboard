import { Event, Attendee, CreateEventInput, CreateAttendeeInput, ApiResponse, ApiListResponse } from '../types';

/**
 * API Client
 * Connects to Next.js API Routes (Serverless)
 */

const API_BASE = '/api';

/**
 * Helper to handle fetch responses and error parsing
 */
async function fetcher<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${url}`, options);

    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || `API Error: ${res.status}`);
    }

    return res.json();
}

export const fetchEvents = async (): Promise<ApiListResponse<Event>> => {
    return fetcher<ApiListResponse<Event>>('/events');
};

export const fetchEvent = async (id: string): Promise<ApiResponse<Event>> => {
    return fetcher<ApiResponse<Event>>(`/events/${id}`);
};

export const createEvent = async (input: CreateEventInput): Promise<ApiResponse<Event>> => {
    return fetcher<ApiResponse<Event>>('/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
    });
};

export const fetchAttendees = async (eventId: string): Promise<ApiListResponse<Attendee>> => {
    return fetcher<ApiListResponse<Attendee>>(`/events/${eventId}/attendees`);
};

export const createAttendee = async (eventId: string, input: CreateAttendeeInput): Promise<ApiResponse<Attendee>> => {
    // Pass eventId in the body as expected by the backend Zod schema
    return fetcher<ApiResponse<Attendee>>('/attendees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...input, eventId }),
    });
};
