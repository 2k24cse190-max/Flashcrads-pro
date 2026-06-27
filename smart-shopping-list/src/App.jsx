import React, { useState } from 'react';
import { useShopping } from './context/ShoppingContext';
import { Home, List, PieChart, StickyNote, Plus, Settings } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ShoppingList from './components/ShoppingList';
import Notes from './components/Notes';
import Stats from './components/Stats';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row pb-16 md:pb-0">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen fixed">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-primary-600 flex items-center gap-2">
            <List className="text-primary-500" />
            SmartShop
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <NavItem active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<Home />} label="Dashboard" />
          <NavItem active={activeTab === 'list'} onClick={() => setActiveTab('list')} icon={<List />} label="Shopping List" />
          <NavItem active={activeTab === 'notes'} onClick={() => setActiveTab('notes')} icon={<StickyNote />} label="Notes" />
          <NavItem active={activeTab === 'stats'} onClick={() => setActiveTab('stats')} icon={<PieChart />} label="Statistics" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-y-auto min-h-screen">
        <header className="flex justify-between items-center mb-8 md:hidden">
          <h1 className="text-xl font-bold text-primary-600 flex items-center gap-2">
            <List className="text-primary-500" />
            SmartShop
          </h1>
        </header>

        {activeTab === 'dashboard' && <Dashboard onNavigate={setActiveTab} />}
        {activeTab === 'list' && <ShoppingList />}
        {activeTab === 'notes' && <Notes />}
        {activeTab === 'stats' && <Stats />}
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-50">
        <MobileNavItem active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<Home />} label="Home" />
        <MobileNavItem active={activeTab === 'list'} onClick={() => setActiveTab('list')} icon={<List />} label="List" />
        <div className="relative -top-6">
          <button 
            onClick={() => setActiveTab('list')} // Could also open an Add Item Modal directly
            className="bg-primary-500 text-white p-4 rounded-full shadow-lg hover:bg-primary-600 transition-colors"
          >
            <Plus size={24} />
          </button>
        </div>
        <MobileNavItem active={activeTab === 'notes'} onClick={() => setActiveTab('notes')} icon={<StickyNote />} label="Notes" />
        <MobileNavItem active={activeTab === 'stats'} onClick={() => setActiveTab('stats')} icon={<PieChart />} label="Stats" />
      </nav>
    </div>
  );
}

function NavItem({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
        active 
          ? 'bg-primary-50 text-primary-600 font-medium' 
          : 'text-slate-600 hover:bg-slate-50'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function MobileNavItem({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 p-2 ${
        active ? 'text-primary-600' : 'text-slate-400'
      }`}
    >
      {React.cloneElement(icon, { size: 20 })}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

export default App;
