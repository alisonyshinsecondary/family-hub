import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

interface Todo {
  id: number;
  title: string;
  description?: string;
  completed: number;
  priority: string;
  due_date?: string;
  project_id?: number;
}

export async function GET() {
  try {
    const todos = db.prepare('SELECT * FROM todos ORDER BY due_date ASC, created_at DESC').all() as Todo[];
    return NextResponse.json(todos);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch todos' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, priority, due_date, project_id } = body;

    const result = db.prepare(`
      INSERT INTO todos (title, description, priority, due_date, project_id)
      VALUES (?, ?, ?, ?, ?)
    `).run(title, description, priority || 'medium', due_date, project_id);

    const newTodo = db.prepare('SELECT * FROM todos WHERE id = ?').get(result.lastInsertRowid) as Todo;
    return NextResponse.json(newTodo, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create todo' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, title, description, completed, priority, due_date, project_id } = body;

    db.prepare(`
      UPDATE todos
      SET title = ?, description = ?, completed = ?, priority = ?, due_date = ?, project_id = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(title, description, completed, priority, due_date, project_id, id);

    const updatedTodo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id) as Todo;
    return NextResponse.json(updatedTodo);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update todo' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Todo ID is required' }, { status: 400 });
    }

    db.prepare('DELETE FROM todos WHERE id = ?').run(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete todo' }, { status: 500 });
  }
}
