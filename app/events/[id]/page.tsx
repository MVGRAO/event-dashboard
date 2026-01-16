"use client";

import React from 'react';
import { useEvent } from '@/hooks/useEvent';
import { useAttendees } from '@/hooks/useAttendees';
import AttendeeForm from '@/components/AttendeeForm';
import Link from 'next/link';
import { format } from 'date-fns';

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = React.use(params);

    const {
        data: eventResp,
        isLoading: isEventLoading,
        isError: isEventError
    } = useEvent(id);

    const {
        data: attendeesResp,
        isLoading: isAttendeesLoading
    } = useAttendees(id);

    if (isEventLoading) {
        return (
            <div className="container" style={{ maxWidth: '800px' }}>
                <div className="skeleton skeleton--text" style={{ width: '20%', marginBottom: '1rem' }}></div>
                <div className="skeleton skeleton--text" style={{ height: '3rem', marginBottom: '1rem' }}></div>
                <div className="skeleton skeleton--text" style={{ width: '40%', marginBottom: '2rem' }}></div>
                <div className="skeleton skeleton--card" style={{ height: '300px' }}></div>
            </div>
        );
    }

    if (isEventError || !eventResp?.data) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Event not found</h2>
                <Link href="/" style={{ color: '#3b82f6', textDecoration: 'underline' }}>
                    &larr; Back to Events
                </Link>
            </div>
        );
    }

    const event = eventResp.data;
    const attendees = attendeesResp?.data || [];
    const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
    });

    return (
        <div className="container" style={{ maxWidth: '1000px' }}>
            <Link href="/" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#6b7280',
                marginBottom: '2rem',
                fontSize: '0.875rem',
                fontWeight: '500'
            }}>
                &larr; Back to Dashboard
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '3rem' }} className="grid-cols-1 md-grid-cols-1">
                {/* Main Content */}
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', lineHeight: '1.1', marginBottom: '1rem' }}>
                        {event.title}
                    </h1>

                    <div style={{
                        display: 'flex',
                        gap: '1.5rem',
                        color: '#4b5563',
                        borderBottom: '1px solid #e5e7eb',
                        paddingBottom: '2rem',
                        marginBottom: '2rem'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            🗓️ <span>{formattedDate}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            👥 <span>{event.attendeeCount || 0} / {event.capacity} Attendees</span>
                        </div>
                    </div>

                    <div style={{ marginBottom: '3rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>About Event</h3>
                        <p style={{ lineHeight: '1.6', color: '#374151', whiteSpace: 'pre-wrap' }}>
                            {event.description}
                        </p>
                    </div>

                    <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                            Registered Attendees ({attendees.length})
                        </h3>

                        {isAttendeesLoading ? (
                            <div className="skeleton skeleton--text" style={{ height: '100px' }}></div>
                        ) : attendees.length > 0 ? (
                            <div style={{
                                display: 'grid',
                                gap: '1rem',
                                backgroundColor: 'white',
                                borderRadius: '0.5rem',
                                border: '1px solid #e5e7eb',
                                overflow: 'hidden'
                            }}>
                                {attendees.map((attendee) => (
                                    <div key={attendee.id} style={{
                                        padding: '1rem 1.5rem',
                                        borderBottom: '1px solid #f3f4f6',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '1rem'
                                    }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            backgroundColor: '#dbeafe',
                                            color: '#2563eb',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 'bold'
                                        }}>
                                            {attendee.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '500' }}>{attendee.name}</div>
                                            <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{attendee.email}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{
                                padding: '2rem',
                                textAlign: 'center',
                                backgroundColor: '#f9fafb',
                                borderRadius: '0.5rem',
                                border: '1px dashed #d1d5db',
                                color: '#6b7280'
                            }}>
                                No attendees yet. Be the first to join!
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar */}
                <aside>
                    <div style={{ position: 'sticky', top: '90px' }}>
                        <AttendeeForm event={event} />
                    </div>
                </aside>
            </div>
        </div>
    );
}
