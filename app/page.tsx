'use client';

import { useState } from 'react';
import Calendar from '@/components/Calendar';
import TodoList from '@/components/TodoList';
import ShoppingList from '@/components/ShoppingList';
import Projects from '@/components/Projects';

type Tab = 'calendar' | 'todos' | 'shopping' | 'projects';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('calendar');

  const tabs = [
    { id: 'calendar' as Tab, label: 'Calendar', icon: '📅' },
    { id: 'todos' as Tab, label: 'To-Do', icon: '✓' },
    { id: 'shopping' as Tab, label: 'Shopping', icon: '🛒' },
    { id: 'projects' as Tab, label: 'Projects', icon: '📋' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Family Hub</h1>
          <p className="text-gray-600 mt-1">Your one-stop family management center</p>
        </div>
      </header>

      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'calendar' && <Calendar />}
        {activeTab === 'todos' && <TodoList />}
        {activeTab === 'shopping' && <ShoppingList />}
        {activeTab === 'projects' && <Projects />}
      </main>

      <footer className="mt-16 py-8 text-center text-gray-500 text-sm">
        <p>Family Hub - Built with Next.js</p>
      </footer>
    </div>
  );
}
