export default function KPICard({ title, value, unit, icon: Icon, trend }) {
  const isPositive = trend >= 0;

  // Format large numbers nicely
  const formatNumber = (num) => {
    const n = Number(num);
    if (isNaN(n)) return '0';
    
    if (n >= 1000000) {
      return (n / 1000000).toFixed(1) + 'M';
    } else if (n >= 1000) {
      return (n / 1000).toFixed(1) + 'K';
    } else if (n >= 1) {
      return n.toFixed(0);
    }
    return n.toFixed(2);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-100 dark:border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm font-semibold uppercase tracking-wide truncate">{title}</p>
          <div className="flex items-baseline gap-2 mt-3 min-w-0">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white truncate break-words">
              {formatNumber(value)}
            </h3>
            {unit && <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium whitespace-nowrap">{unit}</span>}
          </div>
        </div>
        {Icon && (
          <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900 dark:to-blue-800 rounded-lg ml-2 flex-shrink-0">
            <Icon size={20} className="sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
          </div>
        )}
      </div>
      {trend !== undefined && (
        <div className={`text-xs sm:text-sm font-semibold mt-3 flex items-center gap-1 ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          <span className="text-lg">{isPositive ? '↑' : '↓'}</span>
          <span>{Math.abs(trend)}% vs last period</span>
        </div>
      )}
    </div>
  );
}
