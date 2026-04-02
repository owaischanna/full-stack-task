import React from 'react';
import { Moon, Sun, LogOut, User, ArrowLeft, Mail, Calendar } from 'lucide-react';

export default function SettingsPage({ user, campaigns, darkMode, onToggleDarkMode, onLogout, onBack }) {
  // Use real data from the 'user' prop passed from App.jsx
  const accountInfo = {
    name: user?.name || 'User',
    email: user?.email || 'No email provided',
    createdAt: user?.created_at || new Date().toISOString()
  };

  const uniqueClients = [...new Set(campaigns.map(c => c.client_id))].length;
  const activeCount = campaigns.filter(c => c.status === 'active').length;
  const totalSpend = campaigns.reduce((sum, c) => sum + (Number(c.budget) || 0), 0);

  return (
    <div className={`w-full h-screen flex flex-col ${darkMode ? 'bg-slate-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <div className={`border-b ${darkMode ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'} sticky top-0 z-10`}>
        <div className="px-6 py-4 flex items-center gap-4">
          <button onClick={onBack} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-3xl font-bold">Settings</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sidebar Navigation */}
            <div>
              <nav className="space-y-2">
                <button className={`w-full text-left px-4 py-2 rounded-lg ${darkMode ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700'}`}>
                  <div className="flex items-center gap-2">
                    <Sun size={20} />
                    <span>Appearance</span>
                  </div>
                </button>
                <button className={`w-full text-left px-4 py-2 rounded-lg ${darkMode ? 'hover:bg-slate-700 text-gray-400' : 'hover:bg-gray-100'}`}>
                  <div className="flex items-center gap-2">
                    <User size={20} />
                    <span>Account</span>
                  </div>
                </button>
              </nav>
            </div>

            {/* Main Content */}
            <div className="md:col-span-2 space-y-6">
              {/* Appearance Section */}
              <div className={`rounded-lg border p-6 ${darkMode ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                   Appearance
                </h2>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon size={24} className="text-yellow-400" /> : <Sun size={24} className="text-orange-400" />}
                    <div>
                      <p className="font-medium">Dark Mode</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {darkMode ? 'Currently enabled' : 'Currently disabled'}
                      </p>
                    </div>
                  </div>
                  <button onClick={onToggleDarkMode} className={`w-12 h-6 rounded-full flex items-center p-1 ${darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}>
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>

              {/* Real Account Information Section */}
              <div className={`rounded-lg border p-6 ${darkMode ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <User size={20} className="text-blue-500" /> Account Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className={`text-xs uppercase tracking-wider font-bold mb-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Full Name</p>
                    <p className="text-lg font-semibold">{accountInfo.name}</p>
                  </div>
                  <div>
                    <p className={`text-xs uppercase tracking-wider font-bold mb-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Email Address</p>
                    <p className="text-lg font-semibold flex items-center gap-2">
                      <Mail size={16} className="text-gray-400" /> {accountInfo.email}
                    </p>
                  </div>
                  <div>
                    <p className={`text-xs uppercase tracking-wider font-bold mb-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Member Since</p>
                    <p className="text-lg font-semibold flex items-center gap-2">
                      <Calendar size={16} className="text-gray-400" /> {new Date(accountInfo.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Statistics Section */}
              <div className={`rounded-lg border p-6 ${darkMode ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                <h2 className="text-xl font-semibold mb-6">Dashboard Summary</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Campaigns</p>
                    <p className="text-3xl font-bold text-blue-600">{campaigns.length}</p>
                  </div>
                  <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Active</p>
                    <p className="text-3xl font-bold text-green-600">{activeCount}</p>
                  </div>
                  <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Clients</p>
                    <p className="text-3xl font-bold text-purple-600">{uniqueClients}</p>
                  </div>
                  <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Budget</p>
                    <p className="text-2xl font-bold text-orange-600">${(totalSpend / 1000).toFixed(1)}K</p>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className={`rounded-lg border p-6 ${darkMode ? 'border-red-900 bg-red-950/30' : 'border-red-200 bg-red-50'}`}>
                <h2 className="text-xl font-semibold mb-4 text-red-600">Session Management</h2>
                <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Logging out will clear your session and require you to sign in again.
                </p>
                <button onClick={onLogout} className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors">
                  <LogOut size={20} />
                  Logout from Hub
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}