# CLAUDE.MD - Family Hub Project Guide

This file provides context and guidelines for AI assistants (like Claude) working on the Family Hub project.

## Project Overview

Family Hub is a family management application built with Next.js that combines calendars, to-dos, shopping lists, and project planning into a single unified dashboard.

**Tech Stack:**
- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS 4
- SQLite with better-sqlite3
- ESLint for code quality

## Project Structure

```
family-hub/
├── app/
│   ├── api/              # API routes for CRUD operations
│   │   ├── events/       # Calendar events API
│   │   ├── todos/        # To-do list API
│   │   ├── shopping/     # Shopping list API
│   │   └── projects/     # Projects API
│   └── page.tsx          # Main dashboard page
├── components/           # React components
│   ├── Calendar.tsx      # Calendar view with month navigation
│   ├── TodoList.tsx      # Task management component
│   ├── ShoppingList.tsx  # Shopping list with categories
│   └── Projects.tsx      # Project planning component
├── lib/
│   └── db.ts             # SQLite database setup and initialization
├── scripts/              # Utility scripts
├── public/               # Static assets
└── family-hub.db         # SQLite database (auto-created on first run)
```

## Key Features

1. **Calendar** - Month view with color-coded events, event creation/deletion
2. **To-Do List** - Tasks with priority levels, due dates, and project linking
3. **Shopping List** - Categorized items with quantity tracking
4. **Projects** - Complex planning with notes, tasks, status tracking, and budgets

## Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow Next.js 16 App Router conventions
- Use Tailwind CSS for styling (v4 with @tailwindcss/postcss)
- Keep components modular and reusable
- Use server components by default, client components only when needed

### Database
- SQLite database managed by better-sqlite3
- Database initialization happens automatically on first run
- Schema defined in `lib/db.ts`
- API routes handle all database operations

### API Routes
- All CRUD operations go through `/app/api/*` routes
- Use Next.js route handlers (GET, POST, DELETE, etc.)
- Return JSON responses with appropriate status codes
- Handle errors gracefully

### Component Patterns
- Server components for data fetching
- Client components for interactivity (use `'use client'` directive)
- Props should be typed with TypeScript interfaces
- Keep business logic in API routes, not components

## Common Tasks

### Adding a New Feature
1. Create API routes in `app/api/[feature]/`
2. Update database schema in `lib/db.ts` if needed
3. Create component in `components/[Feature].tsx`
4. Add to main dashboard in `app/page.tsx`

### Database Changes
1. Modify schema in `lib/db.ts`
2. Consider migration strategy for existing data
3. Test with fresh database initialization
4. Update TypeScript types to match schema

### Styling
- Use Tailwind utility classes
- Follow existing color scheme and spacing
- Ensure responsive design for mobile devices
- Keep consistent UI patterns across components

## Important Considerations

### Database
- The SQLite database is local and file-based
- No ORM - uses direct SQL queries via better-sqlite3
- Database file is created automatically on first run
- Be careful with concurrent write operations

### State Management
- Currently using React state within components
- API calls fetch fresh data on interactions
- Consider implementing optimistic updates for better UX

### Error Handling
- API routes should catch and return errors appropriately
- Components should handle loading and error states
- User-friendly error messages in UI

## Future Enhancements Roadmap

- Google Calendar integration
- Week/day calendar views
- File attachments for projects
- Multi-user support with permissions
- Mobile app or PWA conversion
- Export/import functionality
- Notifications and reminders

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Notes for AI Assistants

- The user is interested in learning how software development works and the process of it as they build, so explain what you're doing in a way that non-technical users would understand. 
- Always read existing code before making changes
- Maintain consistency with existing patterns
- Test changes with `npm run dev` before committing
- Use TypeScript types - avoid `any`
- Follow the existing component structure
- Keep the database schema in mind when making data changes
- Consider backwards compatibility with existing database
- Maintain the simple, family-friendly UI design
