import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const event = await prisma.event.findUnique({
            where: { id },
            include: {
                _count: {
                    select: { attendees: true },
                },
            },
        });

        if (!event) {
            return NextResponse.json(
                { message: 'Event not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            data: {
                ...event,
                date: event.date.toISOString(),
                attendeeCount: event._count.attendees,
            },
        });
    } catch (error) {
        console.error('Error fetching event:', error);
        return NextResponse.json(
            { message: 'Failed to fetch event' },
            { status: 500 }
        );
    }
}
