'use client';

import { useState, useEffect } from 'react';

interface Project {
  id: number;
  name: string;
  description?: string;
  type: string;
  status: string;
  start_date?: string;
  end_date?: string;
  budget?: number;
  color: string;
  todos: any[];
  notes: any[];
}

interface Note {
  id: number;
  project_id: number;
  content: string;
  created_at: string;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showNewProjectForm, setShowNewProjectForm] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    type: 'general',
    status: 'planning',
    start_date: '',
    end_date: '',
    budget: '',
    color: '#8b5cf6'
  });
  const [newNote, setNewNote] = useState('');
  const [newTodo, setNewTodo] = useState({ title: '', due_date: '' });

  const projectTypes = ['general', 'trip', 'party', 'renovation', 'event', 'other'];
  const statusOptions = ['planning', 'in-progress', 'completed', 'on-hold'];

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    }
  };

  const addProject = async () => {
    if (!newProject.name.trim()) return;

    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProject)
      });
      if (response.ok) {
        await fetchProjects();
        setNewProject({
          name: '',
          description: '',
          type: 'general',
          status: 'planning',
          start_date: '',
          end_date: '',
          budget: '',
          color: '#8b5cf6'
        });
        setShowNewProjectForm(false);
      }
    } catch (error) {
      console.error('Failed to add project:', error);
    }
  };

  const deleteProject = async (id: number) => {
    try {
      await fetch(`/api/projects?id=${id}`, { method: 'DELETE' });
      await fetchProjects();
      if (selectedProject?.id === id) {
        setSelectedProject(null);
      }
    } catch (error) {
      console.error('Failed to delete project:', error);
    }
  };

  const addNote = async () => {
    if (!selectedProject || !newNote.trim()) return;

    try {
      await fetch('/api/projects/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project_id: selectedProject.id, content: newNote })
      });
      await fetchProjects();
      const updated = projects.find(p => p.id === selectedProject.id);
      if (updated) setSelectedProject(updated);
      setNewNote('');
    } catch (error) {
      console.error('Failed to add note:', error);
    }
  };

  const addTodo = async () => {
    if (!selectedProject || !newTodo.title.trim()) return;

    try {
      await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newTodo, project_id: selectedProject.id })
      });
      await fetchProjects();
      const updated = projects.find(p => p.id === selectedProject.id);
      if (updated) setSelectedProject(updated);
      setNewTodo({ title: '', due_date: '' });
    } catch (error) {
      console.error('Failed to add todo:', error);
    }
  };

  const toggleTodoComplete = async (todo: any) => {
    try {
      await fetch('/api/todos', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...todo, completed: todo.completed ? 0 : 1 })
      });
      await fetchProjects();
      if (selectedProject) {
        const updated = projects.find(p => p.id === selectedProject.id);
        if (updated) setSelectedProject(updated);
      }
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Projects</h2>
        <button
          onClick={() => setShowNewProjectForm(!showNewProjectForm)}
          className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded"
        >
          {showNewProjectForm ? 'Cancel' : '+ New Project'}
        </button>
      </div>

      {showNewProjectForm && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <input
            type="text"
            placeholder="Project name"
            className="w-full p-2 border rounded mb-2"
            value={newProject.name}
            onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
          />
          <textarea
            placeholder="Description"
            className="w-full p-2 border rounded mb-2"
            value={newProject.description}
            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-2 mb-2">
            <select
              className="p-2 border rounded"
              value={newProject.type}
              onChange={(e) => setNewProject({ ...newProject, type: e.target.value })}
            >
              {projectTypes.map(type => (
                <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
              ))}
            </select>
            <select
              className="p-2 border rounded"
              value={newProject.status}
              onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2 mb-2">
            <input
              type="date"
              placeholder="Start date"
              className="p-2 border rounded"
              value={newProject.start_date}
              onChange={(e) => setNewProject({ ...newProject, start_date: e.target.value })}
            />
            <input
              type="date"
              placeholder="End date"
              className="p-2 border rounded"
              value={newProject.end_date}
              onChange={(e) => setNewProject({ ...newProject, end_date: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-2 mb-2">
            <input
              type="number"
              placeholder="Budget (optional)"
              className="p-2 border rounded"
              value={newProject.budget}
              onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
            />
            <input
              type="color"
              className="p-2 border rounded"
              value={newProject.color}
              onChange={(e) => setNewProject({ ...newProject, color: e.target.value })}
            />
          </div>
          <button
            onClick={addProject}
            className="w-full px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded"
          >
            Create Project
          </button>
        </div>
      )}

      {projects.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No projects yet. Create one to start planning!</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            {projects.map(project => (
              <div
                key={project.id}
                className={`p-4 rounded-lg border-l-4 cursor-pointer hover:shadow-md transition ${
                  selectedProject?.id === project.id ? 'bg-purple-50 ring-2 ring-purple-300' : 'bg-gray-50'
                }`}
                style={{ borderLeftColor: project.color }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{project.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{project.description}</p>
                    <div className="flex gap-3 mt-2 text-xs">
                      <span className="px-2 py-1 bg-white rounded capitalize">{project.type}</span>
                      <span className="px-2 py-1 bg-white rounded capitalize">{project.status}</span>
                      {project.budget && <span className="px-2 py-1 bg-white rounded">${project.budget}</span>}
                    </div>
                    {project.start_date && (
                      <p className="text-xs text-gray-500 mt-2">
                        {new Date(project.start_date).toLocaleDateString()}
                        {project.end_date && ` - ${new Date(project.end_date).toLocaleDateString()}`}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(`Delete "${project.name}"?`)) {
                        deleteProject(project.id);
                      }
                    }}
                    className="text-red-500 hover:text-red-700 ml-2"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {selectedProject && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-xl font-bold mb-4" style={{ color: selectedProject.color }}>
                {selectedProject.name}
              </h3>

              <div className="mb-6">
                <h4 className="font-semibold mb-2">Tasks ({selectedProject.todos?.length || 0})</h4>
                <div className="space-y-2 mb-3">
                  {selectedProject.todos?.map((todo: any) => (
                    <div key={todo.id} className="flex items-center gap-2 p-2 bg-white rounded">
                      <input
                        type="checkbox"
                        checked={todo.completed === 1}
                        onChange={() => toggleTodoComplete(todo)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className={todo.completed ? 'line-through text-gray-500' : ''}>{todo.title}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="New task"
                    className="flex-1 p-2 border rounded text-sm"
                    value={newTodo.title}
                    onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
                  />
                  <button onClick={addTodo} className="px-3 py-2 bg-purple-500 text-white rounded text-sm">
                    Add
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Notes ({selectedProject.notes?.length || 0})</h4>
                <div className="space-y-2 mb-3 max-h-64 overflow-y-auto">
                  {selectedProject.notes?.map((note: Note) => (
                    <div key={note.id} className="p-3 bg-white rounded text-sm">
                      <p>{note.content}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(note.created_at).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <textarea
                    placeholder="Add a note..."
                    className="flex-1 p-2 border rounded text-sm"
                    rows={2}
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                  />
                  <button onClick={addNote} className="px-3 py-2 bg-purple-500 text-white rounded text-sm">
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
