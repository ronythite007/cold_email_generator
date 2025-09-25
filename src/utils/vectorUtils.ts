import { PortfolioItem, JobListing } from '../types';

// Simple text similarity function for demo purposes
// In a real app, this would use proper vector embeddings
export function calculateSimilarity(text1: string, text2: string): number {
  const words1 = text1.toLowerCase().split(/\s+/);
  const words2 = text2.toLowerCase().split(/\s+/);
  
  const intersection = words1.filter(word => words2.includes(word));
  const union = [...new Set([...words1, ...words2])];
  
  return intersection.length / union.length;
}

export function findRelevantPortfolio(
  job: JobListing,
  portfolio: PortfolioItem[],
  maxItems: number = 3
): PortfolioItem[] {
  const jobText = `${job.title} ${job.description} ${job.requirements.join(' ')}`;
  
  const scored = portfolio.map(item => {
    const portfolioText = `${item.title} ${item.description} ${item.technologies.join(' ')} ${item.tags.join(' ')}`;
    const similarity = calculateSimilarity(jobText, portfolioText);
    
    return { item, similarity };
  });
  
  return scored
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, maxItems)
    .map(({ item }) => item);
}

export function generateJobEmbedding(job: JobListing): number[] {
  // Mock embedding generation
  // In a real app, this would call an embedding API
  const text = `${job.title} ${job.description}`;
  return Array.from({ length: 384 }, (_, i) => 
    Math.sin(text.charCodeAt(i % text.length) * (i + 1)) * 0.1
  );
}