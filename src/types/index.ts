export interface JobListing {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  location: string;
  department: string;
  type: 'full-time' | 'part-time' | 'contract';
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  industry: string;
  outcome: string;
  link?: string;
  tags: string[];
  embedding?: number[];
}

export interface CompanyInfo {
  name: string;
  website: string;
  services: string[];
  description: string;
}

export interface EmailTemplate {
  id: string;
  jobId: string;
  jobTitle: string;
  subject: string;
  content: string;
  tone: 'professional' | 'friendly' | 'concise';
  relevantPortfolio: PortfolioItem[];
  recipientCompany: string;
}

export interface GenerationSettings {
  tone: 'professional' | 'friendly' | 'concise';
  includePortfolio: boolean;
  maxPortfolioItems: number;
  includeCallToAction: boolean;
}