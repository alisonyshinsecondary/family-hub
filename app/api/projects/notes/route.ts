import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

interface ProjectNote {
  id: number;
  project_id: number;
  content: string;
  created_at: string;
  updated_at: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { project_id, content } = body;

    if (!project_id || !content) {
      return NextResponse.json({ error: 'Project ID and content are required' }, { status: 400 });
    }

    const result = db.prepare(`
      INSERT INTO project_notes (project_id, content)
      VALUES (?, ?)
    `).run(project_id, content);

    const newNote = db.prepare('SELECT * FROM project_notes WHERE id = ?').get(result.lastInsertRowid) as ProjectNote;
    return NextResponse.json(newNote, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create note' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, content } = body;

    if (!id || !content) {
      return NextResponse.json({ error: 'Note ID and content are required' }, { status: 400 });
    }

    db.prepare(`
      UPDATE project_notes
      SET content = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(content, id);

    const updatedNote = db.prepare('SELECT * FROM project_notes WHERE id = ?').get(id) as ProjectNote;
    return NextResponse.json(updatedNote);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update note' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Note ID is required' }, { status: 400 });
    }

    db.prepare('DELETE FROM project_notes WHERE id = ?').run(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete note' }, { status: 500 });
  }
}
