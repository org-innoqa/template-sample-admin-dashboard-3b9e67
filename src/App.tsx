import React, { useState } from 'react';
import { LayoutDashboard, Users, Settings, BarChart3, Search, Bell, Menu } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Ocak', satış: 4000 },
  { name: 'Şubat', satış: 3000 },
  { name: 'Mart', satış: 2000 },
  { name: 'Nisan', satış: 2780 },
  { name: 'Mayıs', satış: 1890 },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h1 className="text-2xl font-bold mb-10">Admin Panel</h1>
        <nav className="space-y-4">
          <button onClick={() => setActiveTab('dashboard')} className="flex items-center gap-3 w-full p-2 hover:bg-slate-800 rounded"> <LayoutDashboard size={20} /> Dashboard</button>
          <button onClick={() => setActiveTab('users')} className="flex items-center gap-3 w-full p-2 hover:bg-slate-800 rounded"> <Users size={20} /> Kullanıcılar</button>
          <button onClick={() => setActiveTab('settings')} className="flex items-center gap-3 w-full p-2 hover:bg-slate-800 rounded"> <Settings size={20} /> Ayarlar</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white p-4 flex justify-between items-center shadow-sm">
          <h2 className="text-xl font-semibold">{activeTab === 'dashboard' ? 'Genel Bakış' : activeTab.toUpperCase()}</h2>
          <div className="flex items-center gap-4">
            <Search className="text-gray-400" />
            <Bell className="text-gray-400" />
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-3 gap-6">
                {[ { title: 'Toplam Satış', val: '₺12,400' }, { title: 'Yeni Kullanıcı', val: '1,203' }, { title: 'Aktif Oturum', val: '452' } ].map((item, i) => (
                  <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                    <p className="text-gray-500">{item.title}</p>
                    <p className="text-3xl font-bold">{item.val}</p>
                  </div>
                ))}
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Line type="monotone" dataKey="satış" stroke="#8884d8" /></LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-4">Sistem Ayarları</h3>
              <div className="space-y-4">
                <label className="block">Site Başlığı: <input type="text" className="border p-2 w-full" defaultValue="Admin Panel" /></label>
                <button className="bg-blue-600 text-white px-4 py-2 rounded">Kaydet</button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}