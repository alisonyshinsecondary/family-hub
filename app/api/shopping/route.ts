import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

interface ShoppingItem {
  id: number;
  name: string;
  category: string;
  quantity?: string;
  checked: number;
  notes?: string;
}

export async function GET() {
  try {
    const items = db.prepare('SELECT * FROM shopping_items ORDER BY category, name').all() as ShoppingItem[];
    return NextResponse.json(items);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch shopping items' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, category, quantity, notes } = body;

    const result = db.prepare(`
      INSERT INTO shopping_items (name, category, quantity, notes)
      VALUES (?, ?, ?, ?)
    `).run(name, category || 'general', quantity, notes);

    const newItem = db.prepare('SELECT * FROM shopping_items WHERE id = ?').get(result.lastInsertRowid) as ShoppingItem;
    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create shopping item' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, category, quantity, checked, notes } = body;

    db.prepare(`
      UPDATE shopping_items
      SET name = ?, category = ?, quantity = ?, checked = ?, notes = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(name, category, quantity, checked, notes, id);

    const updatedItem = db.prepare('SELECT * FROM shopping_items WHERE id = ?').get(id) as ShoppingItem;
    return NextResponse.json(updatedItem);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update shopping item' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Shopping item ID is required' }, { status: 400 });
    }

    db.prepare('DELETE FROM shopping_items WHERE id = ?').run(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete shopping item' }, { status: 500 });
  }
}
