import { useState, useMemo, useEffect } from 'react';
import campaignsData from '../data/campaigns.json';
import { getCampaigns, createCampaign, updateCampaign, deleteCampaign } from '../services/api';
import Sidebar from './Sidebar';
import SettingsPage from './SettingsPage';
import AllCampaignsPage from './AllCampaignsPage';
import DarkModeToggle from './DarkModeToggle';
import DateRangePicker from './DateRangePicker';
import KPICard from './KPICard';
import PerformanceChart from './PerformanceChart';
import CampaignTable from './CampaignTable';
import CampaignFormModal from './CampaignFormModal';
import DeleteConfirmModal from './DeleteConfirmModal';
import Pagination from './Pagination';
import Toast from './Toast';
import {
  TrendingUp,
  MousePointer2,
  Eye,
  ShoppingCart,
  DollarSign,
  BarChart3,
  Loader,
  Plus,
} from 'lucide-react';

export default function Dashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  });
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [campaignToDelete, setCampaignToDelete] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLimit, setPageLimit] = useState(10);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
  const [currentView, setCurrentView] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  const handleLogout = () => {
    // Clear auth state - parent (App.jsx) will handle the redirect
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    window.location.reload();
  };

  const handleToggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode);
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleSettingsClick = () => {
    setCurrentView('settings');
  };

  // Fetch campaigns from backend
  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        setLoading(true);
        const result = await getCampaigns({ 
          page: currentPage, 
          limit: pageLimit,
          start_date: dateRange.start,
          end_date: dateRange.end 
        });
        console.log('Fetched campaigns from API:', result);
        setCampaigns(result.campaigns || []);
        setPagination(result.pagination);
        setError('');
      } catch (err) {
        console.error('Error fetching campaigns:', err);
        setError('Failed to load campaigns from API. Using demo data.');
        // Fallback to mock data
        setCampaigns(campaignsData.campaigns);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, [currentPage, pageLimit, dateRange]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  // Handle creating or updating campaign
  const handleCreateOrUpdate = async (formData) => {
    try {
      setActionLoading(true);
      
      // Convert budget to number for backend
      const dataToSend = {
        ...formData,
        client_id: Number(formData.client_id),
        budget: formData.budget ? Number(formData.budget) : 0,
      };
      
      if (editingCampaign) {
        // Update existing campaign
        await updateCampaign(editingCampaign.id, dataToSend);
        showToast(`✅ Campaign "${formData.name}" updated successfully!`);
        // Refresh current page
        const result = await getCampaigns({ page: currentPage, limit: pageLimit });
        setCampaigns(result.campaigns || []);
        setPagination(result.pagination);
      } else {
        // Create new campaign
        await createCampaign(dataToSend);
        showToast(`✅ Campaign "${formData.name}" created successfully!`);
        // Refresh from page 1
        const result = await getCampaigns({ page: 1, limit: pageLimit });
        setCampaigns(result.campaigns || []);
        setPagination(result.pagination);
        setCurrentPage(1);
      }
      setIsFormOpen(false);
      setEditingCampaign(null);
    } catch (err) {
      console.error('Error saving campaign:', err);
      showToast(err.message || 'Failed to save campaign', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  // Handle deleting campaign
  const handleDelete = async () => {
    try {
      setActionLoading(true);
      const campaignName = campaignToDelete.name;
      await deleteCampaign(campaignToDelete.id);
      showToast(`✅ Campaign "${campaignName}" deleted successfully!`);
      // Refresh campaigns
      const result = await getCampaigns({ page: currentPage, limit: pageLimit });
      setCampaigns(result.campaigns || []);
      setPagination(result.pagination);
      setIsDeleteOpen(false);
      setCampaignToDelete(null);
    } catch (err) {
      console.error('Error deleting campaign:', err);
      showToast(err.message || 'Failed to delete campaign', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const openEditForm = (campaign) => {
    setEditingCampaign(campaign);
    setIsFormOpen(true);
  };

  const openCreateForm = () => {
    setEditingCampaign(null);
    setIsFormOpen(true);
  };

  const openDeleteConfirm = (campaign) => {
    setCampaignToDelete(campaign);
    setIsDeleteOpen(true);
  };

  // Calculate KPIs from filtered campaigns
  const filteredCampaigns = useMemo(() => {
    return selectedClient
      ? campaigns.filter((c) => c.client === selectedClient)
      : campaigns;
  }, [selectedClient, campaigns]);

  const kpis = useMemo(() => {
    // Convert string values to numbers - backend returns some fields as strings
    const totalImpressions = filteredCampaigns.reduce((sum, c) => sum + (Number(c.impressions) || 0), 0);
    const totalClicks = filteredCampaigns.reduce((sum, c) => sum + (Number(c.clicks) || 0), 0);
    const totalConversions = filteredCampaigns.reduce((sum, c) => sum + (Number(c.conversions) || 0), 0);
    const totalSpend = filteredCampaigns.reduce((sum, c) => sum + (Number(c.spend) || 0), 0);

    const ctr = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : 0;
    const roas = totalSpend > 0 ? ((totalConversions * 50) / totalSpend).toFixed(2) : 0;

    return {
      impressions: Math.floor(totalImpressions),
      clicks: Math.floor(totalClicks),
      ctr: Number(ctr),
      conversions: Math.floor(totalConversions),
      spend: Math.floor(totalSpend),
      roas: Number(roas),
    };
  }, [filteredCampaigns]);

  const isMobile = window.innerWidth < 768;

  // Generate dynamic chart data based on filtered campaigns and date range
  const chartData = useMemo(() => {
    if (filteredCampaigns.length === 0) {
      // Return empty chart for date range if no campaigns
      const startDate = new Date(dateRange.start);
      const endDate = new Date(dateRange.end);
      const daysCount = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      
      return Array.from({ length: Math.max(7, daysCount) }, (_, i) => ({
        day: `Day ${i + 1}`,
        impressions: 0,
        clicks: 0,
        conversions: 0,
      }));
    }

    // Calculate date range in days
    const startDate = new Date(dateRange.start);
    const endDate = new Date(dateRange.end);
    const daysInRange = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
    const displayDays = Math.max(7, daysInRange);

    // Calculate total metrics from filtered campaigns
    const totalImpressions = filteredCampaigns.reduce((sum, c) => sum + (Number(c.impressions) || 0), 0);
    const totalClicks = filteredCampaigns.reduce((sum, c) => sum + (Number(c.clicks) || 0), 0);
    const totalConversions = filteredCampaigns.reduce((sum, c) => sum + (Number(c.conversions) || 0), 0);

    // Generate data for the selected date range with realistic trends
    return Array.from({ length: displayDays }, (_, i) => {
      const dayProgress = (i + 1) / displayDays;
      
      // Add some variance to make the trend more realistic
      const variance = 0.8 + (Math.sin(i * 0.5) * 0.2);
      const trendFactor = Math.pow(dayProgress, 1.2) * variance;

      // Calculate the actual date for this day
      const currentDay = new Date(startDate);
      currentDay.setDate(currentDay.getDate() + i);
      const dateStr = currentDay.toISOString().split('T')[0];
      const dayLabel = dateStr.split('-').slice(1).join('-'); // MM-DD format

      return {
        day: dayLabel,
        impressions: Math.round((totalImpressions / displayDays) * trendFactor),
        clicks: Math.round((totalClicks / displayDays) * trendFactor),
        conversions: Math.round((totalConversions / displayDays) * trendFactor),
      };
    });
  }, [filteredCampaigns, dateRange]);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar - Hidden when viewing Settings */}
      {currentView !== 'settings' && currentView !== 'allCampaigns' && (
        <Sidebar
          campaigns={campaigns}
          selectedClient={selectedClient}
          onClientSelect={setSelectedClient}
          isMobile={isMobile}
          onClose={() => setIsMobileMenuOpen(false)}
          onLogout={handleLogout}
          onSettingsClick={handleSettingsClick}
          onViewAllCampaigns={() => setCurrentView('allCampaigns')}
        />
      )}

      {/* Show All Campaigns Page */}
      {currentView === 'allCampaigns' ? (
        <AllCampaignsPage
          campaigns={campaigns}
          onBack={() => setCurrentView('dashboard')}
        />
      ) : currentView === 'settings' ? (
        <SettingsPage
          campaigns={campaigns}
          darkMode={darkMode}
          onToggleDarkMode={handleToggleDarkMode}
          onLogout={handleLogout}
          onBack={() => setCurrentView('dashboard')}
        />
      ) : (
        <>
          {/* Main Content */}
          <main className="flex-1 flex flex-col overflow-auto md:ml-64">
        {/* Header */}
        <header className="bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 shadow-sm sticky top-0 z-10 border-b border-gray-200 dark:border-gray-700">
          <div className="px-4 sm:px-6 md:px-8 py-4 space-y-3 sm:space-y-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mt-1 truncate">
                  {selectedClient ? `Showing data for ${selectedClient}` : 'Showing all clients'}
                </p>
              </div>
              <div className="flex items-center gap-2 sm:gap-4 mt-3 sm:mt-0">
                <button
                  onClick={openCreateForm}
                  className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm sm:text-base"
                >
                  <Plus size={18} />
                  <span className="hidden sm:inline">New Campaign</span>
                  <span className="sm:hidden">New</span>
                </button>
                <div className="hidden sm:block">
                  <DateRangePicker onDateRangeChange={setDateRange} />
                </div>
                <DarkModeToggle />
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-3 sm:p-6 md:p-8 overflow-auto">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Loader className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 font-medium">Loading campaigns from backend...</p>
              </div>
            </div>
          ) : error ? (
            <div className="max-w-2xl mx-auto p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
              <p className="text-yellow-800 dark:text-yellow-200">{error}</p>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6 max-w-7xl mx-auto">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                <KPICard
                  title="Impressions"
                  value={kpis.impressions}
                  unit="total"
                  icon={Eye}
                  trend={12}
                />
                <KPICard
                  title="Clicks"
                  value={kpis.clicks}
                  unit="total"
                  icon={MousePointer2}
                  trend={8}
                />
                <KPICard
                  title="Click-Through Rate"
                  value={kpis.ctr}
                  unit="%"
                  icon={TrendingUp}
                  trend={5}
                />
                <KPICard
                  title="Conversions"
                  value={kpis.conversions}
                  unit="total"
                  icon={ShoppingCart}
                  trend={15}
                />
                <KPICard
                  title="Total Spend"
                  value={`$${(kpis.spend / 1000).toFixed(1)}K`}
                  unit=""
                  icon={DollarSign}
                  trend={3}
                />
                <KPICard
                  title="ROAS"
                  value={kpis.roas}
                  unit="x"
                  icon={BarChart3}
                  trend={10}
                />
              </div>

              {/* Chart */}
              <PerformanceChart data={chartData} />

              {/* Campaign Table with Pagination */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
                <CampaignTable
                  campaigns={campaigns}
                  onEdit={openEditForm}
                  onDelete={openDeleteConfirm}
                />
                {/* Pagination */}
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.totalPages}
                  limit={pageLimit}
                  total={pagination.total}
                  onPageChange={setCurrentPage}
                  onLimitChange={(newLimit, newPage) => {
                    setPageLimit(newLimit);
                    setCurrentPage(newPage);
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Modals */}
        <CampaignFormModal
          isOpen={isFormOpen}
          campaign={editingCampaign}
          onClose={() => {
            setIsFormOpen(false);
            setEditingCampaign(null);
          }}
          onSubmit={handleCreateOrUpdate}
          loading={actionLoading}
        />

        <DeleteConfirmModal
          isOpen={isDeleteOpen}
          campaignName={campaignToDelete?.name || ''}
          onConfirm={handleDelete}
          onCancel={() => {
            setIsDeleteOpen(false);
            setCampaignToDelete(null);
          }}
          loading={actionLoading}
        />

        {/* Toast Notification */}
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </main>
        </>
      )}
    </div>
  );
}
