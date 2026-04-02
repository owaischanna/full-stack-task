export default function StepTwo({ formData, onChange }) {
  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
        Step 2: Campaign Objective & Budget
      </h2>
      
      <div className="space-y-6 sm:space-y-8">
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 sm:mb-4 uppercase tracking-wide">
            Campaign Objective
          </label>
          <div className="space-y-2 sm:space-y-3">
            {['awareness', 'consideration', 'conversion'].map(option => (
              <label key={option} className="flex items-center gap-3 cursor-pointer p-2 sm:p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <input
                  type="radio"
                  name="objective"
                  value={option}
                  checked={formData.objective === option}
                  onChange={(e) => onChange('objective', e.target.value)}
                  className="w-4 h-4 accent-blue-600"
                />
                <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium capitalize">
                  {option}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 sm:mb-4 uppercase tracking-wide">
            Target Audience
          </label>
          <textarea
            value={formData.targetAudience}
            onChange={(e) => onChange('targetAudience', e.target.value)}
            placeholder="Describe your target audience (age, interests, demographics, behaviors)"
            rows="3"
            className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 sm:mb-4 uppercase tracking-wide">
            Total Budget (USD)
          </label>
          <input
            type="number"
            value={formData.budget}
            onChange={(e) => onChange('budget', e.target.value)}
            placeholder="50000"
            className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
      </div>
    </div>
  );
}
