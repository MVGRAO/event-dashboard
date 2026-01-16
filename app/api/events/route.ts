import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

// Zod schema for event creation
const createEventSchema = z.object({
    title: z.string().min(3, 'Title is too short'),
    description: z.string().min(10, 'Description is too short'),
    date: z.string().transform((str) => new Date(str)), // Validates date string and converts
    capacity: z.number().int().positive('Capacity must be positive'),
});

export async function GET() {
    try {
        const events = await prisma.event.findMany({
            orderBy: { date: 'asc' },
            include: {
                _count: {
                    select: { attendees: true },
                },
            },
        });

        // Format response to match frontend expectation (Event interface)
        const formattedEvents = events.map((event) => ({
            ...event,
            date: event.date.toISOString(),
            attendeeCount: event._count.attendees,
        }));

        return NextResponse.json({
            data: formattedEvents,
            total: formattedEvents.length
        });
    } catch (error) {
        console.error('Error fetching events:', error);
        return NextResponse.json(
            { message: 'Failed to fetch events' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validate input with Zod
        const validation = createEventSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    message: 'Validation failed',
                    details: validation.error.flatten().fieldErrors
                },
                { status: 400 }
            );
        }

        const { title, description, date, capacity } = validation.data;

        const newEvent = await prisma.event.create({
            data: {
                title,
                description,
                date,
                capacity,
            },
            include: {
                _count: { select: { attendees: true } }
            }
        });

        return NextResponse.json(
            {
                data: {
                    ...newEvent,
                    date: newEvent.date.toISOString(),
                    attendeeCount: 0
                }
            },
            { status: 201 }
        );
    } catch (error) {
        console.error('Error creating event:', error);
        return NextResponse.json(
            { message: 'Failed to create event' },
            { status: 500 }
        );
    }
}
