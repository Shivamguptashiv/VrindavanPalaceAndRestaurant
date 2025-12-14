import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Button, Input, TextArea } from '../../components/UIComponents';
import { LayoutDashboard, BedDouble, Utensils, FileText, Settings, LogOut, Plus, Trash2 } from 'lucide-react';
import { Room, Restaurant, BlogPost } from '../../types';

const AdminLogin = () => {
  const { login } = useData();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      login();
    } else {
      setError('Invalid password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-serif font-bold text-royal-900 mb-6 text-center">Admin Access</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <Input 
            type="password" 
            placeholder="Enter Password (admin123)" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <Button type="submit" className="w-full">Login</Button>
        </form>
      </div>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const { isAuthenticated, logout, rooms, deleteRoom, addRoom, reservations } = useData();
  const [activeTab, setActiveTab] = useState<'overview' | 'rooms' | 'dining' | 'posts' | 'settings'>('overview');

  if (!isAuthenticated) return <AdminLogin />;

  const TabButton = ({ id, icon: Icon, label }: { id: typeof activeTab, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center p-4 text-sm font-medium transition-colors ${activeTab === id ? 'bg-royal-800 text-white' : 'text-slate-400 hover:text-white hover:bg-royal-800/50'}`}
    >
      <Icon className="w-5 h-5 mr-3" />
      {label}
    </button>
  );

  return (
    <div className="flex h-screen bg-stone-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-royal-900 text-white flex flex-col">
        <div className="p-6">
          <h2 className="font-serif text-xl font-bold text-gold-400">Palace Admin</h2>
        </div>
        <nav className="flex-1">
          <TabButton id="overview" icon={LayoutDashboard} label="Overview" />
          <TabButton id="rooms" icon={BedDouble} label="Rooms & Suites" />
          <TabButton id="dining" icon={Utensils} label="Dining" />
          <TabButton id="posts" icon={FileText} label="Blog Posts" />
          <TabButton id="settings" icon={Settings} label="Settings" />
        </nav>
        <div className="p-4 border-t border-royal-800">
          <button onClick={logout} className="flex items-center text-slate-400 hover:text-white transition-colors text-sm">
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-royal-900 capitalize">{activeTab}</h1>
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded shadow-sm border border-stone-200">
              <h3 className="text-slate-500 text-sm uppercase tracking-wider font-bold mb-2">Total Reservations</h3>
              <p className="text-3xl font-bold text-royal-900">{reservations.length}</p>
            </div>
            <div className="bg-white p-6 rounded shadow-sm border border-stone-200">
              <h3 className="text-slate-500 text-sm uppercase tracking-wider font-bold mb-2">Active Rooms</h3>
              <p className="text-3xl font-bold text-royal-900">{rooms.length}</p>
            </div>
            <div className="bg-white p-6 rounded shadow-sm border border-stone-200">
              <h3 className="text-slate-500 text-sm uppercase tracking-wider font-bold mb-2">Pending Requests</h3>
              <p className="text-3xl font-bold text-gold-600">{reservations.filter(r => r.status === 'pending').length}</p>
            </div>

            <div className="col-span-3 bg-white p-6 rounded shadow-sm border border-stone-200 mt-6">
              <h3 className="font-serif font-bold text-xl mb-4">Recent Bookings</h3>
              {reservations.length === 0 ? (
                <p className="text-slate-500">No bookings yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-stone-50 text-slate-500">
                      <tr>
                        <th className="p-3">Guest</th>
                        <th className="p-3">Room ID</th>
                        <th className="p-3">Check In</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reservations.map(res => (
                        <tr key={res.id} className="border-b border-stone-100">
                          <td className="p-3">{res.guestName}</td>
                          <td className="p-3">{res.roomId}</td>
                          <td className="p-3">{res.checkIn}</td>
                          <td className="p-3 capitalize">{res.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'rooms' && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <Button size="sm"><Plus className="w-4 h-4 mr-2" /> Add New Room</Button>
            </div>
            <div className="bg-white rounded shadow-sm border border-stone-200 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-stone-50 border-b border-stone-200">
                  <tr>
                    <th className="p-4 font-serif font-bold">Room Name</th>
                    <th className="p-4 font-serif font-bold">Price</th>
                    <th className="p-4 font-serif font-bold">Capacity</th>
                    <th className="p-4 font-serif font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map(room => (
                    <tr key={room.id} className="border-b border-stone-100 last:border-0 hover:bg-stone-50">
                      <td className="p-4 font-medium">{room.name}</td>
                      <td className="p-4">₹{room.price}</td>
                      <td className="p-4">{room.capacity} Guests</td>
                      <td className="p-4 text-right">
                        <button onClick={() => deleteRoom(room.id)} className="text-red-500 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Other tabs would follow similar patterns for Dining, Posts, Settings */}
        {(activeTab === 'dining' || activeTab === 'posts' || activeTab === 'settings') && (
          <div className="text-center py-20 bg-white rounded shadow-sm border border-stone-200">
            <p className="text-slate-500">Content management for {activeTab} available in full version.</p>
          </div>
        )}
      </main>
    </div>
  );
};