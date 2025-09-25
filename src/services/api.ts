const API_BASE_URL = 'http://localhost:8000';

export interface JobExtractionRequest {
  url: string;
}

export interface EmailGenerationRequest {
  jobs: any[];
  company_info: any;
  settings: any;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

class ApiService {
  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const response = await fetch(url, { ...defaultOptions, ...options });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  async extractJobs(url: string) {
    return this.makeRequest('/api/extract-jobs', {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  }

  async generateEmails(jobs: any[], companyInfo: any, settings: any) {
    return this.makeRequest('/api/generate-emails', {
      method: 'POST',
      body: JSON.stringify({
        jobs,
        company_info: companyInfo,
        settings,
      }),
    });
  }

  async healthCheck() {
    return this.makeRequest('/api/health');
  }
}

export const apiService = new ApiService();