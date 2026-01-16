import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const createAttendeeSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address'),
    eventId: z.string().uuid('Invalid event ID'),
});

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // 1. Validate Input
        const validation = createAttendeeSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    message: 'Validation failed',
                    details: validation.error.flatten().fieldErrors
                },
                { status: 400 }
            );
        }

        const { name, email, eventId } = validation.data;

        // 2. Check Capacity (Transaction not strictly needed for basic check but good practice)
        // We check if the event exists and its capacity
        const event = await prisma.event.findUnique({
            where: { id: eventId },
            include: {
                _count: {
                    select: { attendees: true }
                }
            }
        });

        if (!event) {
            return NextResponse.json(
                { message: 'Event not found' },
                { status: 404 }
            );
        }

        if (event._count.attendees >= event.capacity) {
            return NextResponse.json(
                { message: 'Event is fully booked' },
                { status: 400 }
            );
        }

        // 3. Create Attendee
        try {
            const newAttendee = await prisma.attendee.create({
                data: {
                    name,
                    email,
                    eventId,
                },
            });

            return NextResponse.json(
                { data: newAttendee },
                { status: 201 }
            );
        } catch (dbError: any) {
            // Handle unique constraint violation (duplicate registration)
            if (dbError.code === 'P2002') {
                return NextResponse.json(
                    { message: 'This email is already registered for this event' },
                    { status: 409 }
                );
            }
            throw dbError;
        }

    } catch (error) {
        console.error('Error registering attendee:', error);
        return NextResponse.json(
            { message: 'Failed to register attendee' },
            { status: 500 }
        );
    }
}
