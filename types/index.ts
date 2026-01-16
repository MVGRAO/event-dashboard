/**
 * Core type definitions for Event & Attendee Management Dashboard
 */

/**
 * Represents an event in the system
 */
export interface Event {
  id: string;
  title: string;
  description: string;
  date: string; // ISO 8601 date string
  capacity: number;
  attendeeCount?: number; // Optional: current number of attendees
}

/**
 * Represents an attendee registered for an event
 */
export interface Attendee {
  id: string;
  eventId: string;
  name: string;
  email: string;
  registeredAt?: string; // ISO 8601 timestamp
}

/**
 * Data required to create a new event
 */
export interface CreateEventInput {
  title: string;
  description: string;
  date: string;
  capacity: number;
}

/**
 * Data required to register a new attendee
 */
export interface CreateAttendeeInput {
  name: string;
  email: string;
}

/**
 * API response wrapper for list endpoints
 */
export interface ApiListResponse<T> {
  data: T[];
  total: number;
}

/**
 * API response wrapper for single item endpoints
 */
export interface ApiResponse<T> {
  data: T;
}

/**
 * API error response structure
 */
export interface ApiError {
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}
