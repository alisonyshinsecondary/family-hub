'use client';

import { useState, useEffect } from 'react';

interface Todo {
  id: number;
  title: string;
  description?: string;
  completed: number;
  priority: string;
  due_date?: string;
  project_id?: number;
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState({ title: '', description: '', priority: 'medium', due_date: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await fetch('/api/todos');
      const data = await response.json();
      setTodos(data);
    } catch (error) {
      console.error('Failed to fetch todos:', error);
    }
  };

  const addTodo = async () => {
    if (!newTodo.title.trim()) return;

    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTodo)
      });
      if (response.ok) {
        await fetchTodos();
        setNewTodo({ title: '', description: '', priority: 'medium', due_date: '' });
        setShowAddForm(false);
      }
    } catch (error) {
      console.error('Failed to add todo:', error);
    }
  };

  const toggleComplete = async (todo: Todo) => {
    try {
      await fetch('/api/todos', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...todo, completed: todo.completed ? 0 : 1 })
      });
      await fetchTodos();
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      await fetch(`/api/todos?id=${id}`, { method: 'DELETE' });
      await fetchTodos();
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const incompleteTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">To-Do List</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
        >
          {showAddForm ? 'Cancel' : '+ Add Task'}
        </button>
      </div>

      {showAddForm && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <input
            type="text"
            placeholder="Task title"
            className="w-full p-2 border rounded mb-2"
            value={newTodo.title}
            onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
          />
          <textarea
            placeholder="Description (optional)"
            className="w-full p-2 border rounded mb-2"
            value={newTodo.description}
            onChange={(e) => setNewTodo({ ...newTodo, description: e.target.value })}
          />
          <div className="flex gap-2 mb-2">
            <select
              className="flex-1 p-2 border rounded"
              value={newTodo.priority}
              onChange={(e) => setNewTodo({ ...newTodo, priority: e.target.value })}
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
            <input
              type="date"
              className="flex-1 p-2 border rounded"
              value={newTodo.due_date}
              onChange={(e) => setNewTodo({ ...newTodo, due_date: e.target.value })}
            />
          </div>
          <button
            onClick={addTodo}
            className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
          >
            Add Task
          </button>
        </div>
      )}

      <div className="space-y-4">
        {incompleteTodos.length === 0 && completedTodos.length === 0 && (
          <p className="text-gray-500 text-center py-8">No tasks yet. Add one to get started!</p>
        )}

        {incompleteTodos.map(todo => (
          <div
            key={todo.id}
            className={`border-l-4 p-4 rounded ${getPriorityColor(todo.priority)}`}
          >
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={todo.completed === 1}
                onChange={() => toggleComplete(todo)}
                className="mt-1 w-5 h-5 cursor-pointer"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{todo.title}</h3>
                {todo.description && (
                  <p className="text-sm text-gray-600 mt-1">{todo.description}</p>
                )}
                <div className="flex gap-3 mt-2 text-xs text-gray-500">
                  <span className="capitalize">{todo.priority} priority</span>
                  {todo.due_date && (
                    <span>Due: {new Date(todo.due_date).toLocaleDateString()}</span>
                  )}
                </div>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {completedTodos.length > 0 && (
          <>
            <div className="border-t pt-4 mt-6">
              <h3 className="text-sm font-semibold text-gray-500 mb-3">Completed ({completedTodos.length})</h3>
            </div>
            {completedTodos.map(todo => (
              <div
                key={todo.id}
                className="border-l-4 border-l-gray-300 bg-gray-50 p-4 rounded opacity-60"
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={true}
                    onChange={() => toggleComplete(todo)}
                    className="mt-1 w-5 h-5 cursor-pointer"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 line-through">{todo.title}</h3>
                    {todo.description && (
                      <p className="text-sm text-gray-600 mt-1 line-through">{todo.description}</p>
                    )}
                  </div>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
