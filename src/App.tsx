import React, { useState } from 'react';
import { Mail, Sparkles, Target, Zap } from 'lucide-react';
import { StepIndicator } from './components/StepIndicator';
import { ApiStatus } from './components/ApiStatus';
import { JobListingsStep } from './components/JobListingsStep';
import { CompanyInfoStep } from './components/CompanyInfoStep';
import { EmailGenerationStep } from './components/EmailGenerationStep';
import { JobListing, CompanyInfo, EmailTemplate } from './types';

const STEPS = ['Extract Jobs', 'Company Info', 'Generate Emails', 'Review & Export'];

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    name: '',
    website: '',
    services: [],
    description: ''
  });
  const [generatedEmails, setGeneratedEmails] = useState<EmailTemplate[]>([]);

  const canProceedToStep = (step: number): boolean => {
    switch (step) {
      case 2: return jobs.length > 0;
      case 3: return true;
      case 4: return generatedEmails.length > 0;
      default: return true;
    }
  };

  const handleNext = () => {
    if (currentStep < STEPS.length && canProceedToStep(currentStep + 1)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Cold Mail Generator</h1>
                <p className="text-sm text-gray-600">AI-Powered Outreach Automation</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <ApiStatus />
              <div className="flex items-center gap-2">
                <Target size={16} />
                <span>Smart Matching</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={16} />
                <span>AI-Powered</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={16} />
                <span>Automated</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StepIndicator currentStep={currentStep} totalSteps={STEPS.length} steps={STEPS} />
        
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-8">
            {currentStep === 1 && (
              <JobListingsStep
                onJobsExtracted={setJobs}
                jobs={jobs}
              />
            )}
            
            {currentStep === 2 && (
              <CompanyInfoStep
                companyInfo={companyInfo}
                onCompanyInfoChange={setCompanyInfo}
              />
            )}
            
            {currentStep === 3 && (
              <EmailGenerationStep
                jobs={jobs}
                companyInfo={companyInfo}
                onEmailsGenerated={setGeneratedEmails}
                generatedEmails={generatedEmails}
              />
            )}
            
            {currentStep === 4 && (
              <div className="text-center space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Emails Generated Successfully!</h2>
                  <p className="text-gray-600">Your personalized cold emails are ready for outreach</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <div className="text-2xl font-bold text-green-600">{generatedEmails.length}</div>
                    <div className="text-sm text-green-700">Emails Generated</div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
                    <div className="text-2xl font-bold text-blue-600">{jobs.length}</div>
                    <div className="text-sm text-blue-700">Jobs Processed</div>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 text-center">
                    <div className="text-2xl font-bold text-purple-600">100%</div>
                    <div className="text-sm text-purple-700">Personalized</div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Next Steps</h3>
                  <ul className="text-left space-y-2 text-gray-700">
                    <li>• Review each generated email for accuracy</li>
                    <li>• Customize sender information before sending</li>
                    <li>• Use the CSV export for bulk email campaigns</li>
                    <li>• Track responses to measure effectiveness</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
          
          {/* Navigation */}
          <div className="px-8 py-6 bg-gray-50 border-t border-gray-200 flex justify-between">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Back
            </button>
            
            {currentStep < STEPS.length ? (
              <button
                onClick={handleNext}
                disabled={!canProceedToStep(currentStep + 1)}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next Step
              </button>
            ) : (
              <button
                onClick={() => {
                  setCurrentStep(1);
                  setJobs([]);
                  setGeneratedEmails([]);
                }}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Start New Campaign
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;