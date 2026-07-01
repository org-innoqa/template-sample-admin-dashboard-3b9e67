import React, { useState } from 'react';
import { LayoutDashboard, Users, TrendingUp, Settings, Bell, Search, Menu, ChevronLeft } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [{ name: 'Jan', val: 400 }, { name: 'Feb', val: 300 }, { name: 'Mar', val: 600 }, { name: 'Apr', val: 800 }, { name: 'May', val: 500 }];

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className={`${collapsed ? 'w-16' : 'w-64'} bg-white border-r transition-all duration-300 flex flex-col`}>
        <div className="p-4 flex items-center justify-between font-bold text-primary text-xl">{!collapsed && 'PULSE'} <button onClick={() => setCollapsed(!collapsed)}><Menu size={20}/></button></div>
        <nav className="flex-1 mt-4">
          {['Dashboard', 'Users', 'Trends', 'Settings'].map(item => (
            <button key={item} onClick={() => setActiveTab(item)} className={`w-full flex items-center p-4 ${activeTab === item ? 'bg-blue-50 text-primary' : 'text-gray-600'}`}>
              {item === 'Dashboard' && <LayoutDashboard size={20}/>}
              {item === 'Users' && <Users size={20}/>}
              {item === 'Trends' && <TrendingUp size={20}/>}
              {item === 'Settings' && <Settings size={20}/>}
              {!collapsed && <span className="ml-4">{item}</span>}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">
          <div className="relative w-64"><Search className="absolute left-2 top-2.5 text-gray-400" size={16}/><input className="pl-9 pr-4 py-2 bg-gray-100 rounded-lg w-full text-sm" placeholder="Search..." /></div>
          <div className="flex items-center gap-4"><Bell size={20} className="text-gray-500"/><div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">JD</div></div>
        </header>

        <div className="p-6 overflow-y-auto">
          {activeTab === 'Dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-6">
                {[{l: 'Revenue', v: '$45,231'}, {l: 'Active Users', v: '12,402'}, {l: 'Churn Rate', v: '2.4%'}].map(k => (
                  <div key={k.l} className="bg-white p-6 rounded-xl border shadow-sm"> <p className="text-sm text-gray-500">{k.l}</p><h3 className="text-2xl font-bold">{k.v}</h3></div>
                ))}
              </div>
              <div className="bg-white p-6 rounded-xl border shadow-sm h-80">
                <ResponsiveContainer width="100%" height="100%"><LineChart data={data}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Line type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={2}/></LineChart></ResponsiveContainer>
              </div>
            </div>
          )}
          {activeTab === 'Settings' && (
            <div className="bg-white p-8 rounded-xl border shadow-sm max-w-2xl">
              <h2 className="text-xl font-bold mb-6">Account Settings</h2>
              <div className="space-y-4"><label className="block text-sm font-medium">Email Notifications</label><input type="checkbox" className="toggle" defaultChecked/></div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}