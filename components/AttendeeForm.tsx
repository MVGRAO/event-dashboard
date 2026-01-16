"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCreateAttendee } from '@/hooks/useAttendees';
import { Event } from '@/types';
import styles from './AttendeeForm.module.scss';
import { useEffect } from 'react';
import { useToast } from '@/components/ToastProvider';

const attendeeSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address'),
});

type AttendeeFormData = z.infer<typeof attendeeSchema>;

interface AttendeeFormProps {
    event: Event;
}

export default function AttendeeForm({ event }: AttendeeFormProps) {
    const { mutate: addAttendee, isPending } = useCreateAttendee(event.id);
    const { showToast } = useToast();

    const attendeeCount = event.attendeeCount || 0;
    const isFull = attendeeCount >= event.capacity;
    const percentage = Math.min(100, (attendeeCount / event.capacity) * 100);

    // Progress bar color logic
    let progressClass = '';
    if (percentage >= 100) progressClass = styles.full;
    else if (percentage >= 80) progressClass = styles.warning;

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitSuccessful },
    } = useForm<AttendeeFormData>({
        resolver: zodResolver(attendeeSchema),
    });

    // Reset form when submission is successful (even optimistically)
    useEffect(() => {
        if (isSubmitSuccessful) {
            reset();
        }
    }, [isSubmitSuccessful, reset]);

    const onSubmit = (data: AttendeeFormData) => {
        addAttendee(data, {
            onSuccess: () => {
                showToast({
                    title: 'Attendee added',
                    description: `${data.name} is on the list.`,
                    variant: 'success',
                });
            },
        });
    };

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3>Register Attendee</h3>
                <p>Add a new person to the guest list.</p>

                <div className={styles.capacityIndicator}>
                    <div
                        className={`${styles.bar} ${progressClass}`}
                        style={{ width: `${percentage}%` }}
                    />
                </div>
                <span className={styles.capacityText}>
                    {attendeeCount} / {event.capacity} seats filled
                </span>
            </div>

            {isFull ? (
                <div className={styles.fullMessage}>
                    This event has reached maximum capacity.
                </div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            type="text"
                            className={`${styles.input} ${errors.name ? styles.error : ''}`}
                            placeholder="Jane Doe"
                            {...register('name')}
                        />
                        {errors.name && (
                            <span className={styles.errorMessage}>{errors.name.message}</span>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            className={`${styles.input} ${errors.email ? styles.error : ''}`}
                            placeholder="jane@example.com"
                            {...register('email')}
                        />
                        {errors.email && (
                            <span className={styles.errorMessage}>{errors.email.message}</span>
                        )}
                    </div>

                    <button
                        type="submit"
                        className={styles.button}
                        disabled={isPending}
                    >
                        {isPending ? 'Adding...' : 'Add Attendee'}
                    </button>
                </form>
            )}
        </div>
    );
}
