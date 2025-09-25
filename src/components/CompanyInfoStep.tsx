import React from 'react';
import { Building, Globe, Tag } from 'lucide-react';
import { CompanyInfo } from '../types';

interface CompanyInfoStepProps {
  companyInfo: CompanyInfo;
  onCompanyInfoChange: (info: CompanyInfo) => void;
}

export function CompanyInfoStep({ companyInfo, onCompanyInfoChange }: CompanyInfoStepProps) {
  const handleServiceAdd = (service: string) => {
    if (service.trim() && !companyInfo.services.includes(service.trim())) {
      onCompanyInfoChange({
        ...companyInfo,
        services: [...companyInfo.services, service.trim()]
      });
    }
  };

  const handleServiceRemove = (index: number) => {
    onCompanyInfoChange({
      ...companyInfo,
      services: companyInfo.services.filter((_, i) => i !== index)
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const target = e.target as HTMLInputElement;
      handleServiceAdd(target.value);
      target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Company Information</h2>
        <p className="text-gray-600">Tell us about your company to personalize the cold emails</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6 space-y-6">
        <div>
          <label htmlFor="company-name" className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center gap-2">
              <Building size={16} />
              Company Name
            </div>
          </label>
          <input
            id="company-name"
            type="text"
            value={companyInfo.name}
            onChange={(e) => onCompanyInfoChange({ ...companyInfo, name: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Your Company Name"
          />
        </div>

        <div>
          <label htmlFor="company-website" className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center gap-2">
              <Globe size={16} />
              Website
            </div>
          </label>
          <input
            id="company-website"
            type="url"
            value={companyInfo.website}
            onChange={(e) => onCompanyInfoChange({ ...companyInfo, website: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://yourcompany.com"
          />
        </div>

        <div>
          <label htmlFor="company-description" className="block text-sm font-medium text-gray-700 mb-2">
            Company Description
          </label>
          <textarea
            id="company-description"
            rows={4}
            value={companyInfo.description}
            onChange={(e) => onCompanyInfoChange({ ...companyInfo, description: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Briefly describe what your company does and your core competencies..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center gap-2">
              <Tag size={16} />
              Services Offered
            </div>
          </label>
          <input
            type="text"
            placeholder="Type a service and press Enter"
            onKeyPress={handleKeyPress}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-3"
          />
          
          {companyInfo.services.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {companyInfo.services.map((service, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {service}
                  <button
                    onClick={() => handleServiceRemove(index)}
                    className="ml-2 text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">Pro Tip</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>The more detailed your company information, the better we can personalize your cold emails to match your expertise with the job requirements.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}