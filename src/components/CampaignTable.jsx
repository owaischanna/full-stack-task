import { ChevronUp, ChevronDown, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function CampaignTable({ campaigns, onFilterChange, onEdit, onDelete }) {
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCampaigns = campaigns.filter((campaign) =>
    campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedCampaigns = [...filteredCampaigns].sort((a, b) => {
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (typeof aValue === 'string') {
      return sortConfig.direction === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
  });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getStatusColor = (status) => {
    return status === 'active'
      ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
      : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
  };

  const getROAS = (conversions, spend) => {
    return spend > 0 ? ((conversions * 50) / spend).toFixed(2) : '0.00';
  };

  const SortHeader = ({ label, sortKey }) => (
    <button
      onClick={() => handleSort(sortKey)}
      className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-semibold"
    >
      {label}
      {sortConfig.key === sortKey && (
        sortConfig.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
      )}
    </button>
  );

  return (
    <div>
      <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
        <input
          type="text"
          placeholder="Search campaigns..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
        />
      </div>
      <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600">
        <table className="w-full min-w-max">
          <thead>
            <tr className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 border-b border-gray-200 dark:border-gray-600">
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm">
                <SortHeader label="Campaign" sortKey="name" />
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm hidden sm:table-cell">
                <SortHeader label="Client" sortKey="client" />
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm">Status</th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm hidden lg:table-cell">
                <SortHeader label="Impressions" sortKey="impressions" />
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm hidden md:table-cell">
                <SortHeader label="Clicks" sortKey="clicks" />
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm">
                <SortHeader label="Conv." sortKey="conversions" />
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm">
                <SortHeader label="Spend" sortKey="spend" />
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm hidden sm:table-cell">ROAS</th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-center text-xs sm:text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedCampaigns.map((campaign) => (
              <tr
                key={campaign.id}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors text-xs sm:text-sm"
              >
                <td className="px-3 sm:px-6 py-3 sm:py-4 font-semibold text-gray-900 dark:text-white max-w-xs truncate">
                  {campaign.name}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 text-gray-700 dark:text-gray-300 hidden sm:table-cell">
                  {campaign.client}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4">
                  <span
                    className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(
                      campaign.status
                    )}`}
                  >
                    {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                  </span>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 text-right text-gray-700 dark:text-gray-300 hidden lg:table-cell font-medium">
                  {(campaign.impressions / 1000000).toFixed(1)}M
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 text-right text-gray-700 dark:text-gray-300 hidden md:table-cell font-medium">
                  {(campaign.clicks / 1000).toFixed(0)}K
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 text-right text-gray-700 dark:text-gray-300 font-semibold">
                  {campaign.conversions.toLocaleString()}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 text-right font-bold text-green-600 dark:text-green-400">
                  ${(campaign.spend / 1000).toFixed(1)}K
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 text-right font-bold text-blue-600 dark:text-blue-400 hidden sm:table-cell">
                  {getROAS(campaign.conversions, campaign.spend)}
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 flex gap-2 justify-center">
                  <button
                    onClick={() => onEdit(campaign)}
                    className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-600 rounded-lg transition-colors"
                    title="Edit campaign"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(campaign)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-gray-600 rounded-lg transition-colors"
                    title="Delete campaign"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
