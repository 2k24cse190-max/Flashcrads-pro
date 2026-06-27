import React from 'react';
import { useShopping } from '../context/ShoppingContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

export default function Stats() {
  const { items, budget, setBudget } = useShopping();

  const totalSpent = items.filter(i => i.purchased).reduce((sum, item) => sum + (Number(item.price || 0) * Number(item.quantity || 1)), 0);
  const totalEstimated = items.reduce((sum, item) => sum + (Number(item.price || 0) * Number(item.quantity || 1)), 0);
  
  // Category data for Pie Chart
  const categoryData = items.reduce((acc, item) => {
    const cost = Number(item.price || 0) * Number(item.quantity || 1);
    if (cost > 0) {
      acc[item.category] = (acc[item.category] || 0) + cost;
    }
    return acc;
  }, {});

  const pieData = Object.keys(categoryData).map(key => ({ name: key, value: categoryData[key] }));
  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Shopping Statistics</h2>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-700">Budget Tracker</h3>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Monthly Budget:</span>
            <input 
              type="number" 
              value={budget} 
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-24 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-right font-medium focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Spent: <span className="font-bold text-slate-800">${totalSpent.toFixed(2)}</span></span>
            <span className="text-slate-500">Remaining: <span className="font-bold text-primary-600">${Math.max(0, budget - totalSpent).toFixed(2)}</span></span>
          </div>
          <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${totalSpent > budget ? 'bg-red-500' : 'bg-primary-500'}`}
              style={{ width: `${Math.min(100, budget > 0 ? (totalSpent / budget) * 100 : 0)}%` }}
            ></div>
          </div>
          {budget > 0 && totalSpent > budget && (
            <p className="text-red-500 text-xs mt-1 font-medium">You have exceeded your budget by ${(totalSpent - budget).toFixed(2)}!</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-700 mb-6">Spending by Category</h3>
          {pieData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%" cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-slate-400">
              No spending data available.
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-700 mb-4">Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
              <span className="text-slate-600">Total Items Added</span>
              <span className="font-bold text-xl text-slate-800">{items.length}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-primary-50 rounded-2xl">
              <span className="text-primary-700">Items Purchased</span>
              <span className="font-bold text-xl text-primary-600">{items.filter(i => i.purchased).length}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl">
              <span className="text-blue-700">Total Estimated Cost</span>
              <span className="font-bold text-xl text-blue-600">${totalEstimated.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
