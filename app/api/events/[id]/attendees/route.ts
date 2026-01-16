import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string } > }
) {
    try {
        const { id } = await params; // Event ID

        const attendees = await prisma.attendee.findMany({
            where: { eventId: id },
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json({
            data: attendees,
            total: attendees.length,
        });
    } catch (error) {
        console.error('Error fetching attendees:', error);
        return NextResponse.json(
            { message: 'Failed to fetch attendees' },
            { status: 500 }
        );
    }
}
