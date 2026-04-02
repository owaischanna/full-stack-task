import { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import StepOne from './brief-steps/StepOne';
import StepTwo from './brief-steps/StepTwo';
import StepThree from './brief-steps/StepThree';
import StepFour from './brief-steps/StepFour';
import AIOutputDisplay from './AIOutputDisplay';

export default function CreativeBriefBuilder() {
  const [currentStep, setCurrentStep] = useState(1);
  const [aiOutput, setAiOutput] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    // Step 1: Client details
    clientName: '',
    industry: '',
    website: '',
    competitors: '',

    // Step 2: Campaign objective
    objective: 'awareness',
    targetAudience: '',
    budget: '',

    // Step 3: Creative preferences
    tone: '',
    imageryStyle: '',
    colorDirection: '',
    dos: '',
    donts: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const capitalize = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

      if (!apiKey) {
        // Use mock data for demo
        const mockOutput = {
          campaignTitle: `${formData.clientName || 'Client'} - ${capitalize(formData.objective)} Campaign`,
          headlines: [
            `Discover What ${formData.clientName || 'we'} Can Offer You`,
            `Experience Premium Quality from ${formData.clientName || 'our brand'}`,
            `${formData.clientName || 'The Brand'}: Excellence in ${formData.industry || 'the industry'}`
          ],
          toneOfVoice: `The communication should adopt a ${formData.tone || 'professional'} tone...`,
          channels: {
            'Social Media': 35,
            'Search Ads': 25,
            'Display Network': 20,
            'Video (YouTube)': 15,
            'Other': 5
          },
          visualDirection: `The hero image should feature ${formData.imageryStyle || 'modern, clean'} visuals...`,
          additionalNotes: `Focus messaging on ${formData.objective} goals...`
        };

        // Simulate network delay for better UX
        await new Promise(resolve => setTimeout(resolve, 1500));
        setAiOutput(mockOutput);
        return;
      }

      const prompt = `You are a creative director... (Prompt Truncated for brevity) ...`;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
        })
      });

      if (!response.ok) throw new Error('API request failed');

      const data = await response.json();
      const content = data.choices[0].message.content;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        setAiOutput(JSON.parse(jsonMatch[0]));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Using demo mode with mock data. Check console for details.');
    } finally {
      setIsLoading(false);
    }
  };

  // Render the Display component if AI output exists
  if (aiOutput) {
    return (
      <AIOutputDisplay 
        output={aiOutput} 
        onReset={() => {
          setAiOutput(null);
          setCurrentStep(1);
          setFormData({
            clientName: '', industry: '', website: '', competitors: '',
            objective: 'awareness', targetAudience: '', budget: '',
            tone: '', imageryStyle: '', colorDirection: '', dos: '', donts: ''
          });
        }} 
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="hidden md:block w-64 flex-shrink-0"></div>
      
      <div className="flex-1 overflow-auto pt-16">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-6 sm:py-8 px-4 sm:px-6 md:px-8">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Creative Brief Builder
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                Generate AI-powered creative direction in 4 simple steps
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between mb-3 gap-2 sm:gap-3">
                {[1, 2, 3, 4].map(step => (
                  <div
                    key={step}
                    className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full font-semibold text-xs sm:text-sm transition-all ${
                      step <= currentStep
                        ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg'
                        : 'bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {step}
                  </div>
                ))}
              </div>
              <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 to-blue-500 h-2 rounded-full transition-all duration-300 shadow-lg"
                  style={{ width: `${(currentStep / 4) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Form Steps */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8 border border-gray-200 dark:border-gray-700 mb-6 sm:mb-8">
              {currentStep === 1 && <StepOne formData={formData} onChange={handleInputChange} />}
              {currentStep === 2 && <StepTwo formData={formData} onChange={handleInputChange} />}
              {currentStep === 3 && <StepThree formData={formData} onChange={handleInputChange} />}
              {currentStep === 4 && <StepFour formData={formData} onChange={handleInputChange} />}
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 sm:gap-4">
              <button
                onClick={prevStep}
                disabled={currentStep === 1 || isLoading}
                className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-sm sm:text-base"
              >
                <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Previous</span>
              </button>

              {currentStep === 4 ? (
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-sm sm:text-base min-w-full sm:min-w-48"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <span>Generate</span>
                      <span className="hidden sm:inline">Creative</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={nextStep}
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold text-sm sm:text-base"
                >
                  <span>Next</span>
                  <ChevronRight size={18} className="sm:w-5 sm:h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}