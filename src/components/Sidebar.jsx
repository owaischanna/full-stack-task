import { useState } from 'react';
import { Menu, X, Settings, LogOut, ChevronRight } from 'lucide-react';

export default function Sidebar({ campaigns = [], selectedClient, onClientSelect, isMobile, onClose, onLogout, onSettingsClick, onViewAllCampaigns }) {
  const [activeTab, setActiveTab] = useState('clients');
  const [isOpen, setIsOpen] = useState(!isMobile);

  // Extract unique clients from campaigns
  const clientSet = new Set(campaigns.map(c => c.client_id));
  const clientMap = {
    1: 'Lumiere Skincare',
    2: 'Fashion Forward',
    3: 'InnovateTech',
    4: 'Retail Plus'
  };
  
  const clients = Array.from(clientSet).map(id => ({
    id,
    name: clientMap[id] || `Client ${id}`,
    count: campaigns.filter(c => c.client_id === id).length
  }));

  const handleClientSelect = (clientName) => {
    onClientSelect(clientName);
    if (isMobile) {
      onClose?.();
    }
  };

  const handleLogout = () => {
    onLogout?.();
  };

  return (
    <>
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="fixed top-[72px] left-4 z-50 p-2 bg-blue-600 text-white rounded-lg md:hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 h-[calc(100vh-64px)] w-64 bg-gradient-to-br from-gray-900 to-gray-800 text-white flex flex-col transition-transform duration-300 z-30 md:z-10 shadow-xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4 sm:p-6">
          <h1 className="text-xl sm:text-2xl font-bold text-blue-400">Campaign Hub</h1>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-700">
          <button
            onClick={() => setActiveTab('clients')}
            className={`flex-1 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 transition-all ${
              activeTab === 'clients'
                ? 'border-blue-500 text-blue-400 bg-gray-800'
                : 'border-transparent text-gray-400 hover:text-gray-300'
            }`}
          >
            Clients
          </button>
          <button
            onClick={() => setActiveTab('campaigns')}
            className={`flex-1 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 transition-all ${
              activeTab === 'campaigns'
                ? 'border-blue-500 text-blue-400 bg-gray-800'
                : 'border-transparent text-gray-400 hover:text-gray-300'
            }`}
          >
            Campaigns
          </button>
        </div>

        {/* Clients List - From Backend Data */}
        {activeTab === 'clients' && (
          <div className="p-3 sm:p-4 flex-1 overflow-y-auto">
            <div className="space-y-1.5 sm:space-y-2">
              <button
                onClick={() => handleClientSelect(null)}
                className={`w-full text-left px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg transition-all text-xs sm:text-sm font-medium ${
                  selectedClient === null
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                All Clients ({campaigns.length})
              </button>
              {clients.map((client) => (
                <button
                  key={client.id}
                  onClick={() => handleClientSelect(client.name)}
                  className={`w-full text-left px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg transition-all text-xs sm:text-sm font-medium flex justify-between items-center ${
                    selectedClient === client.name
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <span>{client.name}</span>
                  <span className="text-xs bg-gray-700 px-2 py-0.5 rounded">
                    {client.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Campaigns List - Show Top 5 with View All Link */}
        {activeTab === 'campaigns' && (
          <>
            <div className="p-3 sm:p-4 flex-1 overflow-y-auto">
              <div className="space-y-2">
                {campaigns.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-8">No campaigns found</p>
                ) : (
                  campaigns.slice(0, 5).map((campaign) => (
                    <div
                      key={campaign.id}
                      className="bg-gray-800 rounded-lg p-3 hover:bg-gray-700 transition-all cursor-pointer border border-gray-700 hover:border-gray-600"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="text-sm font-semibold text-white flex-1 break-words line-clamp-2">{campaign.name}</h4>
                      </div>
                      <p className="text-xs text-gray-400 mb-3 truncate">{campaign.client}</p>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${
                            campaign.status === 'active'
                              ? 'bg-green-900 text-green-300'
                              : campaign.status === 'paused'
                              ? 'bg-yellow-900 text-yellow-300'
                              : 'bg-gray-700 text-gray-300'
                          }`}
                        >
                          {campaign.status}
                        </span>
                        <span className="text-xs text-gray-400 font-medium">
                          ${(Number(campaign.spend) / 1000).toFixed(0)}K
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* View All Campaigns Button - NOT in scroll area */}
            <div className="px-3 sm:px-4 py-2 sm:py-3 border-t border-gray-700 bg-gray-800">
              <button 
                onClick={onViewAllCampaigns}
                className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all"
              >
                <span>View All Campaigns</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </>
        )}

        {/* Settings Button - Navigate to Settings Page */}
        <div className="p-3 sm:p-4 border-t border-gray-700 bg-gray-900">
          <button
            onClick={onSettingsClick}
            className="w-full flex items-center gap-3 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-all mb-2 font-medium"
          >
            <Settings size={16} className="sm:w-[18px] sm:h-[18px]" />
            <span>Settings</span>
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-all font-medium"
          >
            <LogOut size={16} className="sm:w-[18px] sm:h-[18px]" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 top-16"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
