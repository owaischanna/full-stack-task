import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import CreativeBriefBuilder from './components/CreativeBriefBuilder';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import SettingsPage from './components/SettingsPage';
import { BarChart3, FileText, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { isAuthenticated, logout, getToken } from './services/api';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try {
      const token = getToken();
      if (token && isAuthenticated()) {
        setAuthenticated(true);
        const storedUser = localStorage.getItem('user');
        if (storedUser && storedUser !== "undefined") {
          setUser(JSON.parse(storedUser));
        }
      }
    } catch (error) {
      console.error('Error restoring session:', error);
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLoginSuccess = (apiResponse) => {
    // Extract the specific user object from the API response
    const userData = apiResponse.user || apiResponse; 
    
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem('user');
    setAuthenticated(false);
    setUser(null);
    setCurrentPage('dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin inline-block w-12 h-12 border-4 border-white border-t-transparent rounded-full mb-4"></div>
          <p className="text-white text-lg font-medium">Loading session...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-100'}`}>
        <Routes>
          {!authenticated ? (
            <>
              <Route path="/login" element={<LoginPage onLoginSuccess={handleLoginSuccess} />} />
              <Route path="/signup" element={<SignupPage onSignupSuccess={handleLoginSuccess} />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </>
          ) : (
            <Route
              path="*"
              element={
                <>
                  <nav className="sticky top-0 z-20 bg-white dark:bg-gray-800 shadow-md h-16 transition-colors">
                    <div className="max-w-7xl mx-auto flex items-center h-full px-4 justify-between">
                      <div className="flex gap-2 cursor-pointer" onClick={() => setCurrentPage('dashboard')}>
                        <BarChart3 className="text-blue-600 w-6 h-6" />
                        <span className="text-lg font-bold text-gray-900 dark:text-white">Campaign Hub</span>
                      </div>
                      
                      <div className="flex gap-4 items-center">
                        <button
                          onClick={() => setCurrentPage('dashboard')}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${currentPage === 'dashboard' ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-300'}`}
                        >
                          Dashboard
                        </button>
                        <button
                          onClick={() => setCurrentPage('brief')}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${currentPage === 'brief' ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-300'}`}
                        >
                          Creative Brief
                        </button>
                        
                        <div className="flex items-center gap-2 border-l pl-4">
                          <div 
                            className="flex items-center gap-2 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            onClick={() => setCurrentPage('settings')}
                          >
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                              {user?.name || user?.email || 'Account'}
                            </span>
                            <SettingsIcon size={16} className="text-gray-500" />
                          </div>

                          <button onClick={handleLogout} className="px-3 py-2 bg-red-100 text-red-700 rounded flex items-center gap-1 hover:bg-red-200 transition-colors">
                            <LogOut size={14} /> <span className="hidden sm:inline">Logout</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </nav>

                  <main className="transition-all duration-300">
                    {currentPage === 'dashboard' && <Dashboard />}
                    {currentPage === 'brief' && <CreativeBriefBuilder />}
                    {currentPage === 'settings' && (
                      <SettingsPage 
                        user={user} 
                        campaigns={[]} 
                        darkMode={darkMode} 
                        onToggleDarkMode={() => setDarkMode(!darkMode)} 
                        onLogout={handleLogout} 
                        onBack={() => setCurrentPage('dashboard')} 
                      />
                    )}
                  </main>
                </>
              }
            />
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;