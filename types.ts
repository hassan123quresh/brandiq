import { LucideIcon } from "lucide-react";


export interface PricingFeature {
  text: string;
  included: boolean;
  highlight?: boolean;
}

export interface PricingTier {
  name: string;
  price: number;
  pricePKR: number;
  features: PricingFeature[];
  cta: string;
  isPopular?: boolean;
  badge?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  result: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  siteLink?: string;
}

export interface Service {
  title: string;
  items: string[];
  icon: LucideIcon;
}

export interface FAQItem {
  question: string;
  answer: string;
}