const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'family-hub.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database schema
console.log('Initializing database schema...');
db.exec(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    start_date TEXT NOT NULL,
    end_date TEXT,
    all_day INTEGER DEFAULT 0,
    location TEXT,
    color TEXT DEFAULT '#3b82f6',
    google_calendar_id TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    type TEXT DEFAULT 'general',
    status TEXT DEFAULT 'planning',
    start_date TEXT,
    end_date TEXT,
    budget REAL,
    color TEXT DEFAULT '#8b5cf6',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    completed INTEGER DEFAULT 0,
    priority TEXT DEFAULT 'medium',
    due_date TEXT,
    project_id INTEGER,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS shopping_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT DEFAULT 'general',
    quantity TEXT,
    checked INTEGER DEFAULT 0,
    notes TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS project_notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
  )
`);

// Clear existing data
console.log('Clearing existing data...');
db.exec('DELETE FROM events');
db.exec('DELETE FROM todos');
db.exec('DELETE FROM shopping_items');
db.exec('DELETE FROM project_notes');
db.exec('DELETE FROM projects');

// Add sample events
console.log('Adding sample calendar events...');
const events = [
  { title: 'Soccer Practice', description: 'Kids soccer practice at the park', start_date: '2025-12-08', color: '#10b981' },
  { title: 'Dentist Appointment', description: 'Family dentist checkup', start_date: '2025-12-10', color: '#3b82f6' },
  { title: 'Pizza Night', description: 'Family pizza and movie night', start_date: '2025-12-13', color: '#f59e0b' },
  { title: 'School Holiday Concert', description: 'Winter concert at school', start_date: '2025-12-15', color: '#8b5cf6' },
  { title: 'Grocery Shopping', description: 'Weekly grocery run', start_date: '2025-12-14', color: '#06b6d4' },
  { title: 'Date Night', description: 'Dinner reservations at 7pm', start_date: '2025-12-07', color: '#ec4899' },
  { title: 'Family Game Night', description: 'Board games and snacks', start_date: '2025-12-20', color: '#f97316' },
  { title: 'Holiday Party Planning', description: 'Plan the holiday party', start_date: '2025-12-12', color: '#ef4444' },
  { title: 'Grandparents Visit', description: 'Grandma and Grandpa coming over', start_date: '2025-12-16', color: '#a855f7' },
  { title: 'Kids Birthday Party', description: 'Birthday celebration', start_date: '2025-12-22', color: '#ec4899' },
];

const insertEvent = db.prepare('INSERT INTO events (title, description, start_date, color, all_day) VALUES (?, ?, ?, ?, 1)');
events.forEach(event => {
  insertEvent.run(event.title, event.description, event.start_date, event.color);
});

// Add sample todos
console.log('Adding sample todos...');
const todos = [
  { title: 'Buy birthday present for Sarah', priority: 'high', due_date: '2025-12-20' },
  { title: 'Call plumber about kitchen sink', priority: 'medium', due_date: '2025-12-08' },
  { title: 'Update family photo album', priority: 'low', due_date: '2025-12-30' },
  { title: 'Schedule car maintenance', priority: 'medium', due_date: '2025-12-15' },
  { title: 'Send holiday cards', priority: 'high', due_date: '2025-12-10' },
];

const insertTodo = db.prepare('INSERT INTO todos (title, priority, due_date, completed) VALUES (?, ?, ?, 0)');
todos.forEach(todo => {
  insertTodo.run(todo.title, todo.priority, todo.due_date);
});

// Add sample shopping items
console.log('Adding sample shopping items...');
const shoppingItems = [
  { name: 'Milk', category: 'dairy', quantity: '1 gallon' },
  { name: 'Bread', category: 'bakery', quantity: '2 loaves' },
  { name: 'Apples', category: 'produce', quantity: '6' },
  { name: 'Chicken breast', category: 'meat', quantity: '2 lbs' },
  { name: 'Eggs', category: 'dairy', quantity: '1 dozen' },
  { name: 'Bananas', category: 'produce', quantity: '1 bunch' },
  { name: 'Pasta', category: 'pantry', quantity: '2 boxes' },
  { name: 'Tomato sauce', category: 'pantry', quantity: '3 jars' },
  { name: 'Paper towels', category: 'household', quantity: '1 pack' },
  { name: 'Cheese', category: 'dairy', quantity: '8 oz' },
];

const insertShoppingItem = db.prepare('INSERT INTO shopping_items (name, category, quantity, checked) VALUES (?, ?, ?, 0)');
shoppingItems.forEach(item => {
  insertShoppingItem.run(item.name, item.category, item.quantity);
});

// Add sample projects
console.log('Adding sample projects...');
const insertProject = db.prepare(`
  INSERT INTO projects (name, description, type, status, start_date, end_date, budget, color)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

const result1 = insertProject.run(
  'Summer Vacation Trip',
  'Planning our family vacation to the beach',
  'trip',
  'planning',
  '2025-07-01',
  '2025-07-15',
  5000,
  '#06b6d4'
);

const result2 = insertProject.run(
  'Holiday Party 2025',
  'Annual family holiday party with friends',
  'party',
  'in-progress',
  '2025-12-24',
  '2025-12-24',
  800,
  '#ef4444'
);

// Add notes to projects
console.log('Adding project notes...');
const insertNote = db.prepare('INSERT INTO project_notes (project_id, content) VALUES (?, ?)');
insertNote.run(result1.lastInsertRowid, 'Research hotels near the beach - looking for family-friendly options with pool');
insertNote.run(result1.lastInsertRowid, 'Check flight prices - best deals seem to be on Tuesday/Wednesday');
insertNote.run(result2.lastInsertRowid, 'Guest list: ~30 people confirmed so far');
insertNote.run(result2.lastInsertRowid, 'Menu ideas: appetizers, main course buffet, dessert bar');
insertNote.run(result2.lastInsertRowid, 'Decorations: red and green theme with string lights');

// Add todos linked to projects
console.log('Adding project todos...');
const insertProjectTodo = db.prepare('INSERT INTO todos (title, priority, due_date, completed, project_id) VALUES (?, ?, ?, ?, ?)');
insertProjectTodo.run('Book hotel reservations', 'high', '2025-01-15', 0, result1.lastInsertRowid);
insertProjectTodo.run('Reserve rental car', 'medium', '2025-01-20', 0, result1.lastInsertRowid);
insertProjectTodo.run('Order party supplies', 'high', '2025-12-10', 0, result2.lastInsertRowid);
insertProjectTodo.run('Confirm catering', 'high', '2025-12-15', 0, result2.lastInsertRowid);
insertProjectTodo.run('Send invitations', 'medium', '2025-12-05', 1, result2.lastInsertRowid);

console.log('✓ Sample data added successfully!');
console.log('You can now run "npm run dev" and view your Family Hub with sample data.');

db.close();
