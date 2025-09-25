import React, { useState } from 'react';
import { Search, ExternalLink, MapPin, Clock, Users } from 'lucide-react';
import { JobListing } from '../types';
import { scrapeJobListings } from '../utils/jobScraper';

interface JobListingsStepProps {
  onJobsExtracted: (jobs: JobListing[]) => void;
  jobs: JobListing[];
}

export function JobListingsStep({ onJobsExtracted, jobs }: JobListingsStepProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleExtractJobs = async () => {
    if (!url.trim()) {
      setError('Please enter a valid careers page URL');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const extractedJobs = await scrapeJobListings(url);
      onJobsExtracted(extractedJobs);
    } catch (err) {
      setError('Failed to extract job listings. Please check the URL and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Extract Job Listings</h2>
        <p className="text-gray-600">Enter a company's careers page URL to automatically extract current job openings</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex gap-3">
          <div className="flex-1">
            <input
              type="url"
              placeholder="https://company.com/careers"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading}
            />
            {error && (
              <p className="mt-2 text-sm text-red-600">{error}</p>
            )}
          </div>
          <button
            onClick={handleExtractJobs}
            disabled={loading || !url.trim()}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Extracting...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Search size={16} />
                Extract Jobs
              </div>
            )}
          </button>
        </div>
      </div>

      {jobs.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Found {jobs.length} Job Listings
          </h3>
          
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-lg font-medium text-gray-900">{job.title}</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Users size={14} />
                    {job.department}
                  </div>
                </div>
                
                <p className="text-gray-600 mb-3 line-clamp-2">{job.description}</p>
                
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {job.type}
                  </div>
                </div>
                
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.requirements.slice(0, 3).map((req, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                      {req.slice(0, 30)}...
                    </span>
                  ))}
                  {job.requirements.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{job.requirements.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}