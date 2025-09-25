import React, { useState, useEffect } from 'react';
import { Wand2, Settings, Eye, Copy, Download, FileText } from 'lucide-react';
import { JobListing, PortfolioItem, CompanyInfo, EmailTemplate, GenerationSettings } from '../types';
import { findRelevantPortfolio } from '../utils/vectorUtils';
import { generateColdEmail, generateSubjectLine, generateEmailsWithAI } from '../utils/emailGenerator';
import { mockPortfolio } from '../data/mockPortfolio';

interface EmailGenerationStepProps {
  jobs: JobListing[];
  companyInfo: CompanyInfo;
  onEmailsGenerated: (emails: EmailTemplate[]) => void;
  generatedEmails: EmailTemplate[];
}

export function EmailGenerationStep({ 
  jobs, 
  companyInfo, 
  onEmailsGenerated,
  generatedEmails 
}: EmailGenerationStepProps) {
  const [settings, setSettings] = useState<GenerationSettings>({
    tone: 'professional',
    includePortfolio: true,
    maxPortfolioItems: 2,
    includeCallToAction: true
  });
  const [generating, setGenerating] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState<EmailTemplate | null>(null);

  const generateEmails = async () => {
    setGenerating(true);
    
    try {
      // Use AI-powered email generation
      const emails = await generateEmailsWithAI(jobs, companyInfo, settings);
      onEmailsGenerated(emails);
    } catch (error) {
      console.error('Email generation failed:', error);
      // Fallback to mock generation
      const emails: EmailTemplate[] = jobs.map(job => {
        const relevantPortfolio = findRelevantPortfolio(job, mockPortfolio, settings.maxPortfolioItems);
        const recipientCompany = extractCompanyFromUrl(window.location.href) || 'the company';
        
        const content = generateColdEmail(job, relevantPortfolio, companyInfo, settings, recipientCompany);
        const subject = generateSubjectLine(job, companyInfo, settings.tone);
        
        return {
          id: `email-${job.id}`,
          jobId: job.id,
          jobTitle: job.title,
          subject,
          content,
          tone: settings.tone,
          relevantPortfolio,
          recipientCompany
        };
      });
      onEmailsGenerated(emails);
    }
    
    setGenerating(false);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const downloadAsText = (email: EmailTemplate) => {
    const content = `Subject: ${email.subject}\n\n${email.content}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cold-email-${email.jobTitle.replace(/\s+/g, '-').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportAllAsCSV = () => {
    const headers = ['Job Title', 'Subject', 'Email Content', 'Relevant Portfolio'];
    const csvData = [
      headers.join(','),
      ...generatedEmails.map(email => [
        `"${email.jobTitle}"`,
        `"${email.subject}"`,
        `"${email.content.replace(/"/g, '""')}"`,
        `"${email.relevantPortfolio.map(p => p.title).join('; ')}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cold-emails-batch.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Generate Cold Emails</h2>
        <p className="text-gray-600">Customize settings and generate personalized emails for each job listing</p>
      </div>

      {/* Settings Panel */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Settings size={20} />
          Generation Settings
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Tone</label>
            <select
              value={settings.tone}
              onChange={(e) => setSettings({ ...settings, tone: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="concise">Concise</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Portfolio Items</label>
            <input
              type="number"
              min="1"
              max="5"
              value={settings.maxPortfolioItems}
              onChange={(e) => setSettings({ ...settings, maxPortfolioItems: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="include-portfolio"
              checked={settings.includePortfolio}
              onChange={(e) => setSettings({ ...settings, includePortfolio: e.target.checked })}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="include-portfolio" className="ml-2 text-sm text-gray-700">
              Include portfolio examples
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="include-cta"
              checked={settings.includeCallToAction}
              onChange={(e) => setSettings({ ...settings, includeCallToAction: e.target.checked })}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="include-cta" className="ml-2 text-sm text-gray-700">
              Include call-to-action
            </label>
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <div className="text-center">
        <button
          onClick={generateEmails}
          disabled={generating || jobs.length === 0}
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {generating ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Generating emails...
            </>
          ) : (
            <>
              <Wand2 size={16} />
              Generate {jobs.length} Email{jobs.length !== 1 ? 's' : ''}
            </>
          )}
        </button>
      </div>

      {/* Generated Emails */}
      {generatedEmails.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Generated Emails ({generatedEmails.length})
            </h3>
            <button
              onClick={exportAllAsCSV}
              className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FileText size={16} />
              Export All as CSV
            </button>
          </div>

          <div className="grid gap-4">
            {generatedEmails.map((email) => (
              <div key={email.id} className="bg-white rounded-xl shadow-sm border p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">{email.jobTitle}</h4>
                    <p className="text-sm text-gray-600">Subject: {email.subject}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedEmail(email)}
                      className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Preview"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => copyToClipboard(`Subject: ${email.subject}\n\n${email.content}`)}
                      className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      title="Copy to clipboard"
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      onClick={() => downloadAsText(email)}
                      className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                      title="Download as text"
                    >
                      <Download size={16} />
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 font-mono text-sm text-gray-700 max-h-32 overflow-hidden">
                  {email.content.slice(0, 200)}...
                </div>

                {email.relevantPortfolio.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs text-gray-500 mb-1">Relevant Portfolio:</p>
                    <div className="flex flex-wrap gap-1">
                      {email.relevantPortfolio.map((item, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {item.title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Email Preview Modal */}
      {selectedEmail && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Email Preview</h3>
                <button
                  onClick={() => setSelectedEmail(null)}
                  className="text-gray-600 hover:text-gray-800"
                >
                  ×
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-1">{selectedEmail.jobTitle}</p>
            </div>
            
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject:</label>
                <p className="font-medium text-gray-900">{selectedEmail.subject}</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700 leading-relaxed">
                  {selectedEmail.content}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function extractCompanyFromUrl(url: string): string | null {
  try {
    const domain = new URL(url).hostname;
    const parts = domain.split('.');
    return parts.length > 1 ? parts[0] : null;
  } catch {
    return null;
  }
}