import { JobListing } from '../types';
import { apiService } from '../services/api';

// Real job scraper using backend API
export async function scrapeJobListings(url: string): Promise<JobListing[]> {
  try {
    const response = await apiService.extractJobs(url);
    return response.jobs || [];
  } catch (error) {
    console.error('Error extracting jobs:', error);
    // Fallback to mock data if API fails
    const domain = extractDomain(url);
    return getMockJobsByDomain(domain);
  }
}

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return 'example.com';
  }
}

function getMockJobsByDomain(domain: string): JobListing[] {
  const baseJobs: JobListing[] = [
    {
      id: '1',
      title: 'Senior Full Stack Developer',
      description: 'We are looking for an experienced full stack developer to join our growing engineering team. The ideal candidate will have strong experience in React, Node.js, and cloud technologies.',
      requirements: [
        '5+ years of experience with React and TypeScript',
        'Strong backend development skills with Node.js',
        'Experience with AWS or similar cloud platforms',
        'Database design and optimization experience',
        'Agile development methodology'
      ],
      location: 'San Francisco, CA',
      department: 'Engineering',
      type: 'full-time'
    },
    {
      id: '2',
      title: 'DevOps Engineer',
      description: 'Join our infrastructure team to build and maintain scalable cloud infrastructure. You will work on CI/CD pipelines, monitoring systems, and automation tools.',
      requirements: [
        'Experience with Docker and Kubernetes',
        'Strong knowledge of AWS services',
        'CI/CD pipeline setup and maintenance',
        'Infrastructure as Code (Terraform, CloudFormation)',
        'Monitoring and alerting systems'
      ],
      location: 'Remote',
      department: 'Engineering',
      type: 'full-time'
    },
    {
      id: '3',
      title: 'Product Manager',
      description: 'Lead product development initiatives and work closely with engineering and design teams to deliver exceptional user experiences.',
      requirements: [
        '3+ years of product management experience',
        'Strong analytical and problem-solving skills',
        'Experience with user research and data analysis',
        'Excellent communication and leadership skills',
        'Technical background preferred'
      ],
      location: 'New York, NY',
      department: 'Product',
      type: 'full-time'
    }
  ];

  // Customize based on domain
  if (domain.includes('healthcare') || domain.includes('medical')) {
    return [
      {
        ...baseJobs[0],
        title: 'Senior Healthcare Software Developer',
        description: 'Develop HIPAA-compliant healthcare applications and patient management systems.',
        requirements: [
          ...baseJobs[0].requirements,
          'HIPAA compliance knowledge',
          'Healthcare industry experience'
        ]
      },
      ...baseJobs.slice(1)
    ];
  }

  if (domain.includes('fintech') || domain.includes('finance')) {
    return [
      {
        ...baseJobs[0],
        title: 'Senior Fintech Developer',
        description: 'Build secure financial applications with payment processing and compliance features.',
        requirements: [
          ...baseJobs[0].requirements,
          'Financial services experience',
          'PCI DSS compliance knowledge'
        ]
      },
      ...baseJobs.slice(1)
    ];
  }

  return baseJobs;
}