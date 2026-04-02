import { useState } from 'react';
import { Calendar, X } from 'lucide-react';

export default function DateRangePicker({ onDateRangeChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState('last7d');
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  const ranges = [
    { id: 'last7d', label: 'Last 7 days', range: 7 },
    { id: 'last30d', label: 'Last 30 days', range: 30 },
    { id: 'last90d', label: 'Last 90 days', range: 90 },
  ];

  const handleRangeSelect = (rangeId, days) => {
    setSelectedRange(rangeId);
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    onDateRangeChange({
      start: startDate.toISOString().split('T')[0],
      end: endDate.toISOString().split('T')[0],
      label: ranges.find((r) => r.id === rangeId)?.label,
    });
    setIsOpen(false);
  };

  const handleCustomRangeApply = () => {
    if (customStart && customEnd) {
      setSelectedRange('custom');
      onDateRangeChange({
        start: customStart,
        end: customEnd,
        label: 'Custom range',
      });
      setIsOpen(false);
    }
  };

  const currentLabel =
    selectedRange === 'custom'
      ? 'Custom range'
      : ranges.find((r) => r.id === selectedRange)?.label || 'Last 30 days';

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-sm sm:text-base font-medium"
      >
        <Calendar size={16} className="sm:w-[18px] sm:h-[18px] text-gray-600 dark:text-gray-400" />
        <span className="text-gray-700 dark:text-gray-300">{currentLabel}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 sm:w-72 bg-white dark:bg-gray-800 rounded-lg shadow-lg z-50 p-3 sm:p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-xs sm:text-sm text-gray-900 dark:text-white">Select Date Range</h4>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            >
              <X size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>
          </div>

          <div className="space-y-1.5 sm:space-y-2 mb-4">
            {ranges.map((range) => (
              <button
                key={range.id}
                onClick={() => handleRangeSelect(range.id, range.range)}
                className={`w-full text-left px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm transition-all font-medium ${
                  selectedRange === range.id
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h5 className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Custom Range
            </h5>
            <div className="space-y-2 sm:space-y-3">
              <input
                type="date"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <input
                type="date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <button
                onClick={handleCustomRangeApply}
                disabled={!customStart || !customEnd}
                className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-xs sm:text-sm"
              >
                Apply Custom Range
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
