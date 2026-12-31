export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceCaseStudy {
  title: string;
  neighborhood: string;
  projectType: string;
  challenge: string;
  solution: string;
  result: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceContent {
  metaTitle?: string;
  metaDescription?: string;
  benefits: ServiceBenefit[];
  processSteps: ServiceProcessStep[];
  // Source notes only. Confirm job records and permission before publishing a result.
  caseStudy: ServiceCaseStudy;
  faqs: ServiceFAQ[];
  localContext: string;
  maintenanceTips: string[];
  whyChooseUs: string;
  relatedServices: string[];
}

export interface Service {
  name: string;
  slug: string;
  category: string;
  keywords: string[];
  shortDescription: string;
  longDescription: string;
  priceIndicator: string;
  content?: ServiceContent;
}

export interface Neighborhood {
  name: string;
  slug: string;
  zip: string;
}

export interface BlogListItem {
  position: number;
  name: string;
  description: string;
  url?: string;
}

export interface BlogPost {
  title: string;
  slug: string;
  category: string;
  date: string;
  dateISO: string;
  updatedISO?: string;
  excerpt: string;
  content: string;
  author: string;
  faqs?: FAQ[];
  listItems?: BlogListItem[];
}

export interface FAQ {
  question: string;
  answer: string;
}
