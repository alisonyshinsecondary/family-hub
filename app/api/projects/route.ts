import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const projects = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all();

    // Get todos and notes for each project
    const projectsWithDetails = projects.map((project: any) => {
      const todos = db.prepare('SELECT * FROM todos WHERE project_id = ?').all(project.id);
      const notes = db.prepare('SELECT * FROM project_notes WHERE project_id = ? ORDER BY created_at DESC').all(project.id);
      return { ...project, todos, notes };
    });

    return NextResponse.json(projectsWithDetails);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, type, status, start_date, end_date, budget, color } = body;

    const result = db.prepare(`
      INSERT INTO projects (name, description, type, status, start_date, end_date, budget, color)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(name, description, type || 'general', status || 'planning', start_date, end_date, budget, color || '#8b5cf6');

    const newProject = db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid);
    return NextResponse.json({ ...newProject, todos: [], notes: [] }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, description, type, status, start_date, end_date, budget, color } = body;

    db.prepare(`
      UPDATE projects
      SET name = ?, description = ?, type = ?, status = ?, start_date = ?, end_date = ?, budget = ?, color = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(name, description, type, status, start_date, end_date, budget, color, id);

    const updatedProject = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    const todos = db.prepare('SELECT * FROM todos WHERE project_id = ?').all(id);
    const notes = db.prepare('SELECT * FROM project_notes WHERE project_id = ? ORDER BY created_at DESC').all(id);

    return NextResponse.json({ ...updatedProject, todos, notes });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
    }

    db.prepare('DELETE FROM projects WHERE id = ?').run(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}
