import React, { useState } from 'react';
import { useShopping } from '../context/ShoppingContext';
import { Plus, Trash2, StickyNote, X } from 'lucide-react';

export default function Notes() {
  const { notes, addNote, deleteNote } = useShopping();
  const [showForm, setShowForm] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '', color: 'bg-yellow-100' });

  const colors = [
    'bg-yellow-100', 'bg-blue-100', 'bg-green-100', 
    'bg-pink-100', 'bg-purple-100', 'bg-orange-100'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newNote.title || newNote.content) {
      addNote(newNote);
      setNewNote({ title: '', content: '', color: 'bg-yellow-100' });
      setShowForm(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Shopping Notes</h2>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-full font-medium flex items-center gap-2 transition shadow-md shadow-primary-500/20"
        >
          <Plus size={20} /> Add Note
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-200">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              type="text" 
              placeholder="Title..." 
              value={newNote.title}
              onChange={(e) => setNewNote({...newNote, title: e.target.value})}
              className="w-full px-4 py-2 text-lg font-bold border-none focus:ring-0 outline-none placeholder-slate-400"
            />
            <textarea 
              placeholder="Write your note here..." 
              value={newNote.content}
              onChange={(e) => setNewNote({...newNote, content: e.target.value})}
              className="w-full px-4 py-2 border-none focus:ring-0 outline-none resize-none h-32 placeholder-slate-400"
            ></textarea>
            
            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
              <div className="flex gap-2">
                {colors.map(color => (
                  <button 
                    key={color} type="button"
                    onClick={() => setNewNote({...newNote, color})}
                    className={`w-6 h-6 rounded-full ${color} ${newNote.color === color ? 'ring-2 ring-offset-2 ring-slate-400' : ''}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-xl transition">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition">Save Note</button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.length === 0 && !showForm ? (
          <div className="col-span-full text-center py-12">
            <StickyNote className="mx-auto mb-3 text-slate-300" size={48} />
            <p className="text-slate-500 font-medium">No notes yet</p>
            <p className="text-slate-400 text-sm">Add a note for recipes, reminders, or meal plans.</p>
          </div>
        ) : (
          notes.map(note => (
            <div key={note.id} className={`${note.color} p-5 rounded-2xl shadow-sm relative group transition-transform hover:-translate-y-1`}>
              <button 
                onClick={() => deleteNote(note.id)}
                className="absolute top-4 right-4 p-1.5 bg-white/50 hover:bg-white text-slate-600 rounded-full opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 size={16} />
              </button>
              <h3 className="font-bold text-slate-800 text-lg mb-2 pr-8">{note.title}</h3>
              <p className="text-slate-700 whitespace-pre-wrap text-sm leading-relaxed">{note.content}</p>
              <p className="text-xs text-slate-500/70 mt-4">
                {new Date(note.dateAdded).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
