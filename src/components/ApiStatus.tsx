import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Wifi, WifiOff } from 'lucide-react';
import { apiService } from '../services/api';

export function ApiStatus() {
  const [status, setStatus] = useState<{
    connected: boolean;
    groqConfigured: boolean;
    portfolioLoaded: boolean;
    loading: boolean;
    error?: string;
  }>({
    connected: false,
    groqConfigured: false,
    portfolioLoaded: false,
    loading: true
  });

  useEffect(() => {
    checkApiStatus();
  }, []);

  const checkApiStatus = async () => {
    try {
      setStatus(prev => ({ ...prev, loading: true, error: undefined }));
      const response = await apiService.healthCheck();
      
      setStatus({
        connected: true,
        groqConfigured: response.groq_api_configured,
        portfolioLoaded: response.portfolio_loaded,
        loading: false
      });
    } catch (error) {
      setStatus({
        connected: false,
        groqConfigured: false,
        portfolioLoaded: false,
        loading: false,
        error: error instanceof Error ? error.message : 'Connection failed'
      });
    }
  };

  if (status.loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
        Checking API status...
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 text-sm">
      <div className="flex items-center gap-2">
        {status.connected ? (
          <CheckCircle size={16} className="text-green-600" />
        ) : (
          <WifiOff size={16} className="text-red-600" />
        )}
        <span className={status.connected ? 'text-green-700' : 'text-red-700'}>
          API {status.connected ? 'Connected' : 'Disconnected'}
        </span>
      </div>

      {status.connected && (
        <>
          <div className="flex items-center gap-2">
            {status.groqConfigured ? (
              <CheckCircle size={16} className="text-green-600" />
            ) : (
              <AlertCircle size={16} className="text-yellow-600" />
            )}
            <span className={status.groqConfigured ? 'text-green-700' : 'text-yellow-700'}>
              AI {status.groqConfigured ? 'Ready' : 'Not Configured'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {status.portfolioLoaded ? (
              <CheckCircle size={16} className="text-green-600" />
            ) : (
              <AlertCircle size={16} className="text-yellow-600" />
            )}
            <span className={status.portfolioLoaded ? 'text-green-700' : 'text-yellow-700'}>
              Portfolio {status.portfolioLoaded ? 'Loaded' : 'Empty'}
            </span>
          </div>
        </>
      )}

      {status.error && (
        <div className="flex items-center gap-2 text-red-600">
          <AlertCircle size={16} />
          <span>{status.error}</span>
        </div>
      )}

      <button
        onClick={checkApiStatus}
        className="text-blue-600 hover:text-blue-800 underline"
      >
        Refresh
      </button>
    </div>
  );
}