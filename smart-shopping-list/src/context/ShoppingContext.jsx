import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const ShoppingContext = createContext();

export const useShopping = () => {
  return useContext(ShoppingContext);
};

export const ShoppingProvider = ({ children }) => {
  // Load initial data from local storage
  const loadState = (key, defaultValue) => {
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);
    return defaultValue;
  };

  const [items, setItems] = useState(() => loadState('shopping_items', []));
  const [categories, setCategories] = useState(() => loadState('shopping_categories', [
    'Vegetables', 'Fruits', 'Dairy', 'Meat', 'Seafood', 'Bakery',
    'Drinks', 'Snacks', 'Spices', 'Rice', 'Grains', 'Cleaning Supplies',
    'Personal Care', 'Medicines', 'Pet Supplies', 'Baby Products', 'Others'
  ]));
  const [notes, setNotes] = useState(() => loadState('shopping_notes', []));
  const [budget, setBudget] = useState(() => loadState('shopping_budget', 0));
  
  // Save to local storage whenever state changes
  useEffect(() => {
    localStorage.setItem('shopping_items', JSON.stringify(items));
  }, [items]);
  
  useEffect(() => {
    localStorage.setItem('shopping_categories', JSON.stringify(categories));
  }, [categories]);
  
  useEffect(() => {
    localStorage.setItem('shopping_notes', JSON.stringify(notes));
  }, [notes]);
  
  useEffect(() => {
    localStorage.setItem('shopping_budget', JSON.stringify(budget));
  }, [budget]);

  // Actions
  const addItem = (item) => {
    setItems([{ id: uuidv4(), dateAdded: new Date().toISOString(), purchased: false, ...item }, ...items]);
  };

  const updateItem = (id, updatedFields) => {
    setItems(items.map(item => item.id === id ? { ...item, ...updatedFields } : item));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const togglePurchased = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, purchased: !item.purchased } : item));
  };

  const addCategory = (category) => {
    if (!categories.includes(category)) {
      setCategories([...categories, category]);
    }
  };
  
  const addNote = (note) => {
    setNotes([{ id: uuidv4(), dateAdded: new Date().toISOString(), ...note }, ...notes]);
  };
  
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const value = {
    items, addItem, updateItem, deleteItem, togglePurchased,
    categories, addCategory,
    notes, addNote, deleteNote,
    budget, setBudget
  };

  return (
    <ShoppingContext.Provider value={value}>
      {children}
    </ShoppingContext.Provider>
  );
};
