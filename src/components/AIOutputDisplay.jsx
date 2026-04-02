import { Download, ArrowLeft } from 'lucide-react';
import { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function AIOutputDisplay({ output, onReset }) {
  const contentRef = useRef(null);

  const exportToPDF = async () => {
    if (!contentRef.current) return;

    try {
      const canvas = await html2canvas(contentRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
        useCORS: true // Added for better external asset handling
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // First Page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Subsequent Pages
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('creative-brief.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const channelPercentages = output.channels || {};
  const totalPercent = Object.values(channelPercentages).reduce((sum, val) => sum + val, 0);

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Empty space for sidebar on desktop */}
      <div className="hidden md:block w-64 flex-shrink-0"></div>
      
      {/* Main content */}
      <div className="flex-1 overflow-auto pt-16">
        <div className="py-6 sm:py-8 px-4 sm:px-6 md:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Header with Actions */}
            <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row justify-between items-start gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Creative Direction
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  AI-Generated Brief & Recommendations
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                <button
                  onClick={exportToPDF}
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:shadow-lg transition-all font-medium text-sm sm:text-base"
                >
                  <Download size={18} className="sm:w-5 sm:h-5" />
                  <span>Export PDF</span>
                </button>
                <button
                  onClick={onReset}
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition-all font-medium text-sm sm:text-base"
                >
                  <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
                  <span>New Brief</span>
                </button>
              </div>
            </div>

            {/* Content for PDF Export */}
            <div
              ref={contentRef}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sm:p-8 md:p-12 space-y-8"
            >
              {/* Campaign Title */}
              <section>
                <h2 className="text-xs sm:text-sm uppercase tracking-widest text-gray-600 dark:text-gray-400 font-semibold mb-3">
                  Campaign Title
                </h2>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                  {output.campaignTitle}
                </h3>
              </section>

              {/* Headline Options */}
              <section className="border-t border-gray-200 dark:border-gray-700 pt-6 sm:pt-8">
                <h2 className="text-xs sm:text-sm uppercase tracking-widest text-gray-600 dark:text-gray-400 font-semibold mb-4">
                  Headline Options
                </h2>
                <div className="space-y-2 sm:space-y-3">
                  {output.headlines && output.headlines.map((headline, idx) => (
                    <div
                      key={idx}
                      className="flex gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                    >
                      <span className="text-base sm:text-lg font-bold text-blue-600 dark:text-blue-400 flex-shrink-0">
                        {idx + 1}.
                      </span>
                      <p className="text-sm sm:text-base text-gray-900 dark:text-white font-medium">
                        {headline}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Tone of Voice */}
              <section className="border-t border-gray-200 dark:border-gray-700 pt-6 sm:pt-8">
                <h2 className="text-xs sm:text-sm uppercase tracking-widest text-gray-600 dark:text-gray-400 font-semibold mb-4">
                  Tone of Voice Guide
                </h2>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {output.toneOfVoice}
                </p>
              </section>

              {/* Channel Recommendations */}
              <section className="border-t border-gray-200 dark:border-gray-700 pt-6 sm:pt-8">
                <h2 className="text-xs sm:text-sm uppercase tracking-widest text-gray-600 dark:text-gray-400 font-semibold mb-4">
                  Recommended Channels & Budget Allocation
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {Object.entries(channelPercentages).map(([channel, percentage]) => (
                    <div key={channel} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-xs sm:text-sm text-gray-900 dark:text-white capitalize">
                          {channel}
                        </span>
                        <span className="text-base sm:text-lg font-bold text-blue-600 dark:text-blue-400">
                          {percentage}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-600 to-blue-500 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                {totalPercent > 0 && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
                    Total: {totalPercent}%
                  </p>
                )}
              </section>

              {/* Visual Direction */}
              <section className="border-t border-gray-200 dark:border-gray-700 pt-6 sm:pt-8">
                <h2 className="text-xs sm:text-sm uppercase tracking-widest text-gray-600 dark:text-gray-400 font-semibold mb-4">
                  Key Visual Direction
                </h2>
                <div className="bg-blue-50 dark:bg-blue-900 border-l-4 border-blue-600 p-4 sm:p-6 rounded-r-lg">
                  <p className="text-xs sm:text-sm text-gray-800 dark:text-gray-100 leading-relaxed">
                    {output.visualDirection}
                  </p>
                </div>
              </section>

              {/* Additional Notes */}
              {output.additionalNotes && (
                <section className="border-t border-gray-200 dark:border-gray-700 pt-6 sm:pt-8">
                  <h2 className="text-xs sm:text-sm uppercase tracking-widest text-gray-600 dark:text-gray-400 font-semibold mb-4">
                    Additional Recommendations
                  </h2>
                  <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {output.additionalNotes}
                  </p>
                </section>
              )}

              {/* Footer for PDF */}
              <section className="border-t border-gray-200 dark:border-gray-700 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                <p>Generated by Creative Brief Builder - AI-Assisted Campaign Planning</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}