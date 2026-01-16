"use client";

import { useEvents } from '@/hooks/useEvents';
import EventCard from '@/components/EventCard';
import EventForm from '@/components/EventForm';

export default function Home() {
  const { data, isLoading, isError, error } = useEvents();

  return (
    <div className="grid grid-cols-1 lg-grid-cols-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

      {/* Left Column: Event List */}
      <section style={{ gridColumn: 'span 2' }}>
        <h1 className="mb-4" style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Upcoming Events</h1>

        {isLoading && (
          <div className="grid grid-cols-1 md-grid-cols-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton skeleton--card"></div>
            ))}
          </div>
        )}

        {isError && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#ef4444', backgroundColor: '#fee2e2', borderRadius: '0.5rem' }}>
            <h3 style={{ fontWeight: 'bold' }}>Error loading events</h3>
            <p>{(error as Error).message}</p>
          </div>
        )}

        {!isLoading && !isError && data?.data.length === 0 && (
          <div style={{ padding: '3rem', textAlign: 'center', backgroundColor: 'white', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>No events found</h3>
            <p style={{ color: '#6b7280' }}>Get started by creating your first event!</p>
          </div>
        )}

        {!isLoading && !isError && data?.data && data.data.length > 0 && (
          <div className="grid grid-cols-1 md-grid-cols-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {data.data.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Right Column: Create Event Form */}
      <aside>
        <div style={{ position: 'sticky', top: '90px' }}>
          <EventForm />
        </div>
      </aside>

    </div>
  );
}
