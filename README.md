# Family Hub

Your one-stop family management center for calendars, to-dos, shopping lists, and project planning.

## Features

- **Calendar** - Combined calendar view with month navigation, color-coded events, and easy event creation
- **To-Do List** - Task management with priority levels, due dates, and project linking
- **Shopping List** - Organized by categories with quantity tracking and check-off functionality
- **Projects** - Complex planning for trips, parties, and events with dedicated notes and task tracking

## Tech Stack

- Next.js 16 with App Router
- TypeScript
- Tailwind CSS
- SQLite database
- Better-sqlite3

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

The database will be automatically initialized on first run, creating a `family-hub.db` file in the project root.

## Project Structure

```
family-hub/
├── app/
│   ├── api/           # API routes for CRUD operations
│   │   ├── events/
│   │   ├── todos/
│   │   ├── shopping/
│   │   └── projects/
│   └── page.tsx       # Main dashboard
├── components/        # React components
│   ├── Calendar.tsx
│   ├── TodoList.tsx
│   ├── ShoppingList.tsx
│   └── Projects.tsx
├── lib/
│   └── db.ts          # SQLite database setup
└── family-hub.db      # SQLite database file (created on first run)
```

## Usage

### Calendar
- Click any date to add an event
- Click an event to delete it
- Navigate months with Previous/Next buttons

### To-Do List
- Add tasks with priority levels and due dates
- Check off completed tasks
- Delete tasks when done

### Shopping List
- Add items with categories and quantities
- Organize by category (produce, dairy, meat, etc.)
- Check off items as you shop
- Clear all checked items at once

### Projects
- Create projects for complex planning (trips, parties, etc.)
- Add notes and tasks specific to each project
- Track project status and budget
- View all project details in one place

## Future Enhancements

- Google Calendar integration for syncing external calendars
- Week/day views for the calendar
- File attachments for projects
- Shared user accounts with permissions
- Mobile-responsive design improvements
- Export/import functionality

## Built With

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
