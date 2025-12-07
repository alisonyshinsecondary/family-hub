import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

interface Event {
  id: number;
  title: string;
  description?: string;
  start_date: string;
  end_date?: string;
  all_day: number;
  location?: string;
  color: string;
}

export async function GET() {
  try {
    const events = db.prepare('SELECT * FROM events ORDER BY start_date DESC').all() as Event[];
    return NextResponse.json(events);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, start_date, end_date, all_day, location, color } = body;

    const result = db.prepare(`
      INSERT INTO events (title, description, start_date, end_date, all_day, location, color)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(title, description, start_date, end_date, all_day || 0, location, color || '#3b82f6');

    const newEvent = db.prepare('SELECT * FROM events WHERE id = ?').get(result.lastInsertRowid) as Event;
    return NextResponse.json(newEvent, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create event' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, title, description, start_date, end_date, all_day, location, color } = body;

    db.prepare(`
      UPDATE events
      SET title = ?, description = ?, start_date = ?, end_date = ?, all_day = ?, location = ?, color = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(title, description, start_date, end_date, all_day, location, color, id);

    const updatedEvent = db.prepare('SELECT * FROM events WHERE id = ?').get(id) as Event;
    return NextResponse.json(updatedEvent);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update event' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Event ID is required' }, { status: 400 });
    }

    db.prepare('DELETE FROM events WHERE id = ?').run(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete event' }, { status: 500 });
  }
}
