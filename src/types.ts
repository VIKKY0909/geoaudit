export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  duration: string;
  iconName: string;
  badge?: string;
  pricingEstimate: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  domainUrl: string;
  displayUrl: string;
  tagline: string;
  industry: string;
  isCustomSolution: boolean;
  servicesProvided: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  challenge: string;
  solution: string;
  imageUrl?: string;
  automationFeature?: {
    title: string;
    description: string;
  };
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface AuditReport {
  domain: string;
  seoScore: number;
  aeoScore: number;
  speedScore: number;
  automationScore: number;
  issues: {
    category: 'SEO' | 'AEO' | 'Speed' | 'Automation';
    severity: 'High' | 'Medium' | 'Low';
    title: string;
    description: string;
    remediation: string;
  }[];
  summary: string;
}
