'use client';

import { useState, useEffect } from 'react';

interface ShoppingItem {
  id: number;
  name: string;
  category: string;
  quantity?: string;
  checked: number;
  notes?: string;
}

export default function ShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [newItem, setNewItem] = useState({ name: '', category: 'general', quantity: '', notes: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  const categories = ['general', 'produce', 'dairy', 'meat', 'bakery', 'frozen', 'pantry', 'household', 'other'];

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await fetch('/api/shopping');
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error('Failed to fetch shopping items:', error);
    }
  };

  const addItem = async () => {
    if (!newItem.name.trim()) return;

    try {
      const response = await fetch('/api/shopping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem)
      });
      if (response.ok) {
        await fetchItems();
        setNewItem({ name: '', category: 'general', quantity: '', notes: '' });
        setShowAddForm(false);
      }
    } catch (error) {
      console.error('Failed to add item:', error);
    }
  };

  const toggleChecked = async (item: ShoppingItem) => {
    try {
      await fetch('/api/shopping', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...item, checked: item.checked ? 0 : 1 })
      });
      await fetchItems();
    } catch (error) {
      console.error('Failed to toggle item:', error);
    }
  };

  const deleteItem = async (id: number) => {
    try {
      await fetch(`/api/shopping?id=${id}`, { method: 'DELETE' });
      await fetchItems();
    } catch (error) {
      console.error('Failed to delete item:', error);
    }
  };

  const clearChecked = async () => {
    const checkedItems = items.filter(item => item.checked);
    for (const item of checkedItems) {
      await deleteItem(item.id);
    }
  };

  const uncheckedItems = items.filter(i => !i.checked);
  const checkedItems = items.filter(i => i.checked);

  const groupByCategory = (items: ShoppingItem[]) => {
    return items.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {} as Record<string, ShoppingItem[]>);
  };

  const groupedUnchecked = groupByCategory(uncheckedItems);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Shopping List</h2>
          <p className="text-sm text-gray-500 mt-1">
            {uncheckedItems.length} item{uncheckedItems.length !== 1 ? 's' : ''} to buy
          </p>
        </div>
        <div className="flex gap-2">
          {checkedItems.length > 0 && (
            <button
              onClick={clearChecked}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded"
            >
              Clear Checked
            </button>
          )}
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
          >
            {showAddForm ? 'Cancel' : '+ Add Item'}
          </button>
        </div>
      </div>

      {showAddForm && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <input
            type="text"
            placeholder="Item name"
            className="w-full p-2 border rounded mb-2"
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          />
          <div className="flex gap-2 mb-2">
            <select
              className="flex-1 p-2 border rounded"
              value={newItem.category}
              onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Quantity (optional)"
              className="flex-1 p-2 border rounded"
              value={newItem.quantity}
              onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
            />
          </div>
          <input
            type="text"
            placeholder="Notes (optional)"
            className="w-full p-2 border rounded mb-2"
            value={newItem.notes}
            onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
          />
          <button
            onClick={addItem}
            className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
          >
            Add Item
          </button>
        </div>
      )}

      <div className="space-y-6">
        {Object.keys(groupedUnchecked).length === 0 && checkedItems.length === 0 && (
          <p className="text-gray-500 text-center py-8">No items in your shopping list yet!</p>
        )}

        {Object.entries(groupedUnchecked).map(([category, categoryItems]) => (
          <div key={category}>
            <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">{category}</h3>
            <div className="space-y-2">
              {categoryItems.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded hover:bg-gray-100"
                >
                  <input
                    type="checkbox"
                    checked={item.checked === 1}
                    onChange={() => toggleChecked(item)}
                    className="w-5 h-5 cursor-pointer"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{item.name}</span>
                      {item.quantity && (
                        <span className="text-sm text-gray-500">({item.quantity})</span>
                      )}
                    </div>
                    {item.notes && (
                      <p className="text-sm text-gray-600 mt-1">{item.notes}</p>
                    )}
                  </div>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        {checkedItems.length > 0 && (
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">Checked ({checkedItems.length})</h3>
            <div className="space-y-2">
              {checkedItems.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded opacity-60"
                >
                  <input
                    type="checkbox"
                    checked={true}
                    onChange={() => toggleChecked(item)}
                    className="w-5 h-5 cursor-pointer"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium line-through">{item.name}</span>
                      {item.quantity && (
                        <span className="text-sm text-gray-500 line-through">({item.quantity})</span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
