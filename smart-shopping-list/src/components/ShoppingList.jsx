import React, { useState } from 'react';
import { useShopping } from '../context/ShoppingContext';
import { Search, Filter, Plus, Heart, Trash2, Edit2, Check, X } from 'lucide-react';
import ItemForm from './ItemForm';

export default function ShoppingList() {
  const { items, categories, togglePurchased, deleteItem } = useShopping();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return 'text-red-500 bg-red-50 border-red-200';
      case 'Medium': return 'text-orange-500 bg-orange-50 border-orange-200';
      case 'Low': return 'text-green-500 bg-green-50 border-green-200';
      default: return 'text-slate-500 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Shopping List</h2>
        <button 
          onClick={() => { setEditingItem(null); setShowForm(true); }}
          className="bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-full font-medium flex items-center gap-2 transition shadow-md shadow-primary-500/20 w-full sm:w-auto justify-center"
        >
          <Plus size={20} /> Add Item
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search items..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 bg-white shadow-sm"
          />
        </div>
        <div className="relative w-full sm:w-48">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <select 
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 bg-white shadow-sm appearance-none"
          >
            <option value="All">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {showForm && (
        <ItemForm 
          item={editingItem} 
          onClose={() => { setShowForm(false); setEditingItem(null); }} 
        />
      )}

      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
              <Search size={32} />
            </div>
            <p className="text-slate-500 font-medium">No items found</p>
            <p className="text-slate-400 text-sm mt-1">Try adjusting your filters or add a new item.</p>
          </div>
        ) : (
          filteredItems.map(item => (
            <div 
              key={item.id} 
              className={`group flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border transition-all ${
                item.purchased 
                  ? 'bg-slate-50 border-slate-200 opacity-75' 
                  : 'bg-white border-slate-100 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="flex items-start gap-4 flex-1">
                <button 
                  onClick={() => togglePurchased(item.id)}
                  className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    item.purchased 
                      ? 'bg-primary-500 border-primary-500 text-white' 
                      : 'border-slate-300 text-transparent hover:border-primary-400'
                  }`}
                >
                  <Check size={14} />
                </button>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className={`font-bold text-lg ${item.purchased ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                      {item.name}
                    </h3>
                    {item.priority && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold uppercase ${getPriorityColor(item.priority)}`}>
                        {item.priority}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-slate-500">
                    <span className="font-medium text-primary-600 bg-primary-50 px-2 py-0.5 rounded-md">
                      {item.quantity} {item.unit}
                    </span>
                    <span>{item.category}</span>
                    {item.brand && <span>Brand: {item.brand}</span>}
                  </div>
                  {item.notes && (
                    <p className="text-sm text-slate-400 mt-2 italic flex items-center gap-1">
                      <span className="w-1 h-1 bg-slate-300 rounded-full inline-block"></span>
                      {item.notes}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 sm:border-l border-slate-100 pt-3 sm:pt-0 sm:pl-4 mt-2 sm:mt-0 gap-2">
                <div className="text-right">
                  <p className="text-xs text-slate-400 uppercase font-medium">Total</p>
                  <p className="text-lg font-bold text-slate-700">
                    ${(Number(item.price || 0) * Number(item.quantity || 1)).toFixed(2)}
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => { setEditingItem(item); setShowForm(true); }}
                    className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-full transition"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => deleteItem(item.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
