export default function StepFour({ formData }) {
  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
        Step 4: Review & Submit
      </h2>
      
      <div className="space-y-6 sm:space-y-8">
        {/* Client Details Section */}
        <div className="border-l-4 border-blue-600 pl-4 sm:pl-6 py-2">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
            Client Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Client Name</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.clientName || '-'}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Industry</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.industry || '-'}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Website</p>
              <p className="font-medium text-gray-900 dark:text-white truncate">{formData.website || '-'}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Competitors</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.competitors || '-'}</p>
            </div>
          </div>
        </div>

        {/* Campaign Details Section */}
        <div className="border-l-4 border-green-600 pl-4 sm:pl-6 py-2">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
            Campaign Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Objective</p>
              <p className="font-medium text-gray-900 dark:text-white capitalize">{formData.objective}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Budget</p>
              <p className="font-medium text-gray-900 dark:text-white">${formData.budget || '-'}</p>
            </div>
            <div className="col-span-1 sm:col-span-2">
              <p className="text-gray-600 dark:text-gray-400">Target Audience</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.targetAudience || '-'}</p>
            </div>
          </div>
        </div>

        {/* Creative Preferences Section */}
        <div className="border-l-4 border-purple-600 pl-4 sm:pl-6 py-2">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
            Creative Preferences
          </h3>
          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Tone & Voice</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.tone || '-'}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Imagery Style</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.imageryStyle || '-'}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Color Direction</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.colorDirection || '-'}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Do's</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.dos || '-'}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Don'ts</p>
              <p className="font-medium text-gray-900 dark:text-white">{formData.donts || '-'}</p>
            </div>
          </div>
        </div>

        {/* Notice */}
        <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4 sm:p-6">
          <p className="text-xs sm:text-sm text-blue-800 dark:text-blue-200">
            <span className="font-semibold">Ready to submit?</span> Your brief will be sent to our AI model to generate a structured creative direction document. Click "Generate Creative Direction" to proceed.
          </p>
        </div>
      </div>
    </div>
  );
}
