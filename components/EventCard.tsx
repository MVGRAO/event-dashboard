import Link from 'next/link';
import { Event } from '@/types';
import styles from './EventCard.module.scss';
import { format } from 'date-fns';

interface EventCardProps {
    event: Event;
}

export default function EventCard({ event }: EventCardProps) {
    const isFull = (event.attendeeCount || 0) >= event.capacity;
    const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
    });

    return (
        <Link href={`/events/${event.id}`} className={styles.card}>
            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.title}>{event.title}</h3>
                </div>

                <div className={styles.date}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    {formattedDate}
                </div>

                <p className={styles.description}>{event.description}</p>
            </div>

            <div className={styles.footer}>
                <div className={`${styles.capacity} ${isFull ? styles.full : ''}`}>
                    <strong>{event.attendeeCount || 0}</strong> / {event.capacity} Attendees
                </div>

                {isFull && (
                    <span className={`${styles.status} ${styles.full}`}>
                        FULL
                    </span>
                )}
            </div>
        </Link>
    );
}
