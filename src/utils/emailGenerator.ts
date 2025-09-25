import { JobListing, PortfolioItem, CompanyInfo, GenerationSettings } from '../types';
import { apiService } from '../services/api';

// Real email generation using backend API
export async function generateEmailsWithAI(
  jobs: JobListing[],
  companyInfo: CompanyInfo,
  settings: GenerationSettings
): Promise<any[]> {
  try {
    const response = await apiService.generateEmails(jobs, companyInfo, settings);
    return response.emails || [];
  } catch (error) {
    console.error('Error generating emails with AI:', error);
    // Fallback to mock generation
    return jobs.map(job => ({
      id: `email-${job.id}`,
      jobId: job.id,
      jobTitle: job.title,
      subject: generateSubjectLine(job, companyInfo, settings.tone),
      content: generateColdEmail(job, [], companyInfo, settings, 'Target Company'),
      tone: settings.tone,
      relevantPortfolio: [],
      recipientCompany: 'Target Company'
    }));
  }
}

// Fallback mock email generation
export function generateColdEmail(
  job: JobListing,
  relevantPortfolio: PortfolioItem[],
  companyInfo: CompanyInfo,
  settings: GenerationSettings,
  recipientCompany: string
): string {
  const { tone, includePortfolio, includeCallToAction } = settings;
  
  const greeting = getGreeting(tone);
  const introduction = getIntroduction(job, companyInfo, recipientCompany, tone);
  const expertise = getExpertiseSection(job, relevantPortfolio, companyInfo, tone);
  const portfolioSection = includePortfolio ? getPortfolioSection(relevantPortfolio, tone) : '';
  const callToAction = includeCallToAction ? getCallToAction(tone) : '';
  const closing = getClosing(tone, companyInfo);

  return `${greeting}

${introduction}

${expertise}

${portfolioSection}

${callToAction}

${closing}`.replace(/\n\n\n+/g, '\n\n');
}

function getGreeting(tone: string): string {
  switch (tone) {
    case 'friendly':
      return 'Hi there!';
    case 'concise':
      return 'Hello,';
    default:
      return 'Dear Hiring Manager,';
  }
}

function getIntroduction(
  job: JobListing,
  companyInfo: CompanyInfo,
  recipientCompany: string,
  tone: string
): string {
  const templates = {
    professional: `I hope this email finds you well. I noticed your open position for ${job.title} at ${recipientCompany}, and I believe ${companyInfo.name} could be an excellent partner to help you find the perfect candidate for this role.`,
    friendly: `I came across your ${job.title} opening and thought you might be interested in learning how ${companyInfo.name} has helped similar companies build exceptional teams for roles just like this one.`,
    concise: `Re: ${job.title} position at ${recipientCompany}. ${companyInfo.name} specializes in helping companies like yours build high-performing teams.`
  };
  
  return templates[tone as keyof typeof templates];
}

function getExpertiseSection(
  job: JobListing,
  relevantPortfolio: PortfolioItem[],
  companyInfo: CompanyInfo,
  tone: string
): string {
  const relevantTechs = relevantPortfolio.flatMap(p => p.technologies).slice(0, 5);
  const techList = relevantTechs.join(', ');
  
  const templates = {
    professional: `Our team has extensive experience in ${techList} and has successfully delivered projects in ${relevantPortfolio[0]?.industry || 'various industries'}. We understand the specific challenges that come with ${job.title} roles and have a proven track record of helping companies build scalable, efficient solutions.`,
    friendly: `We've worked with technologies like ${techList} and helped companies tackle exactly the kind of challenges your ${job.title} will be facing. Our approach focuses on finding candidates who not only have the technical skills but also fit seamlessly into your team culture.`,
    concise: `Expertise: ${techList}. Proven track record in ${relevantPortfolio[0]?.industry || 'similar projects'}.`
  };
  
  return templates[tone as keyof typeof templates];
}

function getPortfolioSection(portfolio: PortfolioItem[], tone: string): string {
  const topProject = portfolio[0];
  if (!topProject) return '';
  
  const templates = {
    professional: `For instance, we recently ${topProject.description.toLowerCase()}. This project resulted in ${topProject.outcome}, demonstrating our ability to deliver measurable results for our clients.`,
    friendly: `Just recently, we ${topProject.description.toLowerCase()}, which led to ${topProject.outcome}. We'd love to bring similar success to your team!`,
    concise: `Recent success: ${topProject.title} - ${topProject.outcome}.`
  };
  
  return templates[tone as keyof typeof templates];
}

function getCallToAction(tone: string): string {
  const templates = {
    professional: `I would welcome the opportunity to discuss how we can support your hiring needs for this role. Would you be available for a brief 15-minute call this week to explore how we might collaborate?`,
    friendly: `I'd love to chat about how we can help you find the perfect ${''} for your team. Are you free for a quick call sometime this week?`,
    concise: `Available for a 15-minute call to discuss collaboration. Let me know your availability.`
  };
  
  return templates[tone as keyof typeof templates];
}

function getClosing(tone: string, companyInfo: CompanyInfo): string {
  const templates = {
    professional: `Thank you for your time and consideration. I look forward to hearing from you.\n\nBest regards,\n[Your Name]\n${companyInfo.name}\n${companyInfo.website}`,
    friendly: `Thanks for reading, and I hope we can connect soon!\n\nCheers,\n[Your Name]\n${companyInfo.name}\n${companyInfo.website}`,
    concise: `Best regards,\n[Your Name]\n${companyInfo.name}\n${companyInfo.website}`
  };
  
  return templates[tone as keyof typeof templates];
}

export function generateSubjectLine(job: JobListing, companyInfo: CompanyInfo, tone: string): string {
  const templates = {
    professional: `Partnership Opportunity - ${job.title} Role`,
    friendly: `Quick chat about your ${job.title} opening?`,
    concise: `Re: ${job.title} - ${companyInfo.name}`
  };
  
  return templates[tone as keyof typeof templates];
}