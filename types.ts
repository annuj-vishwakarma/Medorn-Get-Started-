
export interface Feature {
  id: string;
  title: string;
  category: string;
  icon: string;
  description: string;
  details: string[];
  metrics: { label: string; value: string }[];
  image: string;
}

export interface CaseStudy {
  id: string;
  industry: string;
  company: string;
  title: string;
  challenge: string;
  solution: string;
  results: string[];
  tags: string[];
  image: string;
}

export type NavSection = 'features' | 'case-studies' | 'ai-assistant';
