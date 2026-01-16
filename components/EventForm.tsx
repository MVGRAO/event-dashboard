"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCreateEvent } from '@/hooks/useEvents';
import styles from './EventForm.module.scss';
import { useState } from 'react';

// Validation Schema
const eventSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters'),
    description: z.string().min(10, 'Description must be at least 10 characters'),
    date: z.string().refine((date) => new Date(date) > new Date(), {
        message: 'Event date must be in the future',
    }),
    capacity: z.number().min(1, 'Capacity must be at least 1'),
});

type EventFormData = z.infer<typeof eventSchema>;

export default function EventForm() {
    const { mutate: createEvent, isPending } = useCreateEvent();
    const [showSuccess, setShowSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<EventFormData>({
        resolver: zodResolver(eventSchema),
        defaultValues: {
            capacity: 50,
        },
    });

    const onSubmit = (data: EventFormData) => {
        createEvent(data, {
            onSuccess: () => {
                reset();
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 3000);
            },
        });
    };

    return (
        <div className={styles.formCard}>
            <div className={styles.formHeader}>
                <h2>Create New Event</h2>
                <p>Host your next gathering using our simple event manager.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className={styles.formGrid}>
                <div className={styles.formGroup}>
                    <label htmlFor="title">Event Title</label>
                    <input
                        id="title"
                        type="text"
                        className={`${styles.input} ${errors.title ? styles.error : ''}`}
                        placeholder="e.g. Summer Networking Mixer"
                        {...register('title')}
                    />
                    {errors.title && (
                        <span className={styles.errorMessage}>{errors.title.message}</span>
                    )}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        className={`${styles.textarea} ${errors.description ? styles.error : ''}`}
                        placeholder="What is this event about?"
                        {...register('description')}
                    />
                    {errors.description && (
                        <span className={styles.errorMessage}>{errors.description.message}</span>
                    )}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="date">Date & Time</label>
                    <input
                        id="date"
                        type="datetime-local"
                        className={`${styles.input} ${errors.date ? styles.error : ''}`}
                        {...register('date')}
                    />
                    {errors.date && (
                        <span className={styles.errorMessage}>{errors.date.message}</span>
                    )}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="capacity">Max Capacity</label>
                    <input
                        id="capacity"
                        type="number"
                        className={`${styles.input} ${errors.capacity ? styles.error : ''}`}
                        {...register('capacity', { valueAsNumber: true })}
                    />
                    {errors.capacity && (
                        <span className={styles.errorMessage}>{errors.capacity.message}</span>
                    )}
                </div>

                <button
                    type="submit"
                    className={styles.submitButton}
                    disabled={isPending}
                >
                    {isPending && <div className={styles.spinner}></div>}
                    {isPending ? 'Creating Event...' : 'Create Event'}
                </button>

                {showSuccess && (
                    <div style={{
                        marginTop: '1rem',
                        padding: '0.75rem',
                        backgroundColor: '#d1fae5',
                        color: '#065f46',
                        borderRadius: '0.375rem',
                        fontSize: '0.875rem',
                        textAlign: 'center'
                    }}>
                        Event created successfully!
                    </div>
                )}
            </form>
        </div>
    );
}
