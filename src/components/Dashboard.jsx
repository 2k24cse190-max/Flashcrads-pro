import React from 'react';
import { useShopping } from '../context/ShoppingContext';
import { ShoppingBag, CheckCircle, Clock, DollarSign, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

export default function Dashboard({ onNavigate }) {
  const { items, budget } = useShopping();

  const purchasedItems = items.filter(i => i.purchased);
  const pendingItems = items.filter(i => !i.purchased);
  const progress = items.length > 0 ? Math.round((purchasedItems.length / items.length) * 100) : 0;
  
  const estimatedTotal = items.reduce((sum, item) => sum + (Number(item.price || 0) * Number(item.quantity || 1)), 0);
  const spent = purchasedItems.reduce((sum, item) => sum + (Number(item.price || 0) * Number(item.quantity || 1)), 0);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-6 text-white shadow-lg shadow-primary-500/30">
        <p className="text-primary-100 font-medium mb-1">{format(new Date(), 'EEEE, MMMM do')}</p>
        <h2 className="text-3xl font-bold mb-6">{getGreeting()}!</h2>
        
        <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm border border-white/10 flex items-center justify-between">
          <div>
            <p className="text-primary-100 text-sm">Shopping Progress</p>
            <p className="text-2xl font-bold">{progress}%</p>
          </div>
          <div className="w-16 h-16 rounded-full border-4 border-white/20 flex items-center justify-center relative">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
              <circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-white/20" />
              <circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" strokeWidth="4" 
                strokeDasharray="175" strokeDashoffset={175 - (175 * progress) / 100} 
                className="text-white transition-all duration-1000" />
            </svg>
            <span className="text-sm font-bold">{purchasedItems.length}/{items.length}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-2">
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
            <CheckCircle size={20} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Completed</p>
            <p className="text-xl font-bold text-slate-800">{purchasedItems.length} items</p>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-2">
          <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Remaining</p>
            <p className="text-xl font-bold text-slate-800">{pendingItems.length} items</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-2 col-span-2 sm:col-span-1">
          <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-500">
            <DollarSign size={20} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Estimated Total</p>
            <p className="text-xl font-bold text-slate-800">${estimatedTotal.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-2 col-span-2 sm:col-span-1">
          <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-500">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Current Spending</p>
            <p className="text-xl font-bold text-slate-800">${spent.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-8">
        <h3 className="text-lg font-bold text-slate-800">Recent Items</h3>
        <button onClick={() => onNavigate('list')} className="text-primary-600 text-sm font-medium hover:underline">View All</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {items.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            <ShoppingBag className="mx-auto mb-3 text-slate-300" size={48} />
            <p>Your list is empty.</p>
            <button onClick={() => onNavigate('list')} className="mt-4 px-6 py-2 bg-primary-50 text-primary-600 rounded-full font-medium hover:bg-primary-100 transition">
              Add Items
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-slate-50">
            {items.slice(0, 5).map(item => (
              <li key={item.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.purchased ? 'bg-primary-50 text-primary-500' : 'bg-slate-100 text-slate-400'}`}>
                  <ShoppingBag size={18} />
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${item.purchased ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{item.name}</p>
                  <p className="text-sm text-slate-500">{item.quantity} {item.unit}</p>
                </div>
                {item.price > 0 && (
                  <p className="font-medium text-slate-700">${(item.price * item.quantity).toFixed(2)}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
