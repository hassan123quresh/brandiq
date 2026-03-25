import { Monitor, Smartphone, Cpu, Megaphone, Palette, ShieldCheck, DollarSign, PenTool, Lock, UserX, Rocket } from "lucide-react";
import { PricingTier, CaseStudy, Service, FAQItem } from "./types";


export const PRICING_TIERS: PricingTier[] = [
  {
    name: "STARTER",
    price: 800,
    pricePKR: 50000,
    features: [
      { text: "Professional Website Development", included: true },
      { text: "Mobile Responsive Design", included: true },
      { text: "SEO Foundation & Performance", included: true },
      { text: "Basic Analytics Setup", included: true },
      { text: "Brand Identity Package ($300 value)", included: false },
      { text: "Professional Copywriting", included: false },
      { text: "Conversion-focused Design", included: false },
      { text: "Full CMS Integration", included: false },
      { text: "AI Chatbots & Integration", included: false },
      { text: "N8N Business Automation", included: false },
    ],
    cta: "Start Simple"
  },
  {
    name: "PROFESSIONAL",
    price: 1800,
    pricePKR: 70000,
    features: [
      { text: "Professional Website Development", included: true },
      { text: "Mobile Responsive Design", included: true },
      { text: "SEO Foundation & Performance", included: true },
      { text: "Basic Analytics Setup", included: true },
      { text: "Brand Identity Package ($300 value)", included: true },
      { text: "Professional Copywriting", included: true, highlight: true },
      { text: "Conversion-focused Design", included: true },
      { text: "Full CMS Integration", included: true },
      { text: "AI Chatbots & Integration", included: false },
      { text: "N8N Business Automation", included: false },
    ],
    cta: "Go Professional",
    isPopular: true
  },
  {
    name: "COMPLETE",
    price: 2400,
    pricePKR: 120000,
    features: [
      { text: "Professional Website Development", included: true },
      { text: "Mobile Responsive Design", included: true },
      { text: "SEO Foundation & Performance", included: true },
      { text: "Basic Analytics Setup", included: true },
      { text: "Brand Identity Package", included: true },
      { text: "Professional Copywriting", included: true },
      { text: "Conversion-focused Design", included: true },
      { text: "Full CMS Integration", included: true },
      { text: "AI Chatbots & Integration", included: true, highlight: true },
      { text: "N8N Business Automation", included: true, highlight: true },
    ],
    cta: "Get Complete Control",
    badge: "AI Powered"
  }
];

export const SERVICES: Service[] = [
  {
    title: "Web Development",
    items: ["Custom Business Websites", "E-Commerce Platforms", "Progressive Web Apps", "Landing Pages"],
    icon: Monitor
  },
  {
    title: "Mobile App Development",
    items: ["iOS & Android Native", "Cross-Platform Solutions", "App Store Optimization", "Post-Launch Updates"],
    icon: Smartphone
  },
  {
    title: "Custom Software",
    items: ["SaaS Platforms", "Business Automation", "API Integrations", "Legacy System Modernization"],
    icon: Cpu
  },
  {
    title: "Digital Marketing",
    items: ["SEO Optimization", "Social Media Strategy", "Content Marketing", "Conversion Optimization"],
    icon: Megaphone
  },
  {
    title: "Brand Identity",
    items: ["Visual Identity Systems", "Brand Guidelines", "Marketing Collateral", "Logo Refinement"],
    icon: Palette
  },
  {
    title: "Ongoing Support",
    items: ["Monthly Maintenance", "Performance Monitoring", "Feature Additions", "Priority Support"],
    icon: ShieldCheck
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Why are you more expensive than [competitor]?",
    answer: "Because we're solving different problems. $500 developers sell code. We sell revenue growth. They give you a template and disappear. We give you a strategic asset and stick around. Our clients don't need to redesign in 12 months."
  },
  {
    question: "Do I really need professional copywriting?",
    answer: "Only if you want to convert visitors into customers. Your site could be beautiful, but if the copy doesn't speak to customer pain points, you're wasting money. Good copy is the difference between 'nice website' and 'my sales doubled.'"
  },
  {
    question: "What if I want to make changes myself later?",
    answer: "That's exactly why we offer CMS integration. With it, you control everything—prices, photos, content, pages. Without it, you're emailing us every time you want to change something. Most clients find independence worth the investment."
  },
  {
    question: "How long until my site is live?",
    answer: "Standard timeline is 5 weeks. Week 1: Strategy. Weeks 2-3: Design & Development. Week 4: Content. Week 5: Launch. Rush delivery is available for +30% if you need to launch in 3 weeks."
  },
  {
    question: "What happens after the 2 weeks of support?",
    answer: "You have options. Many clients need nothing—the site works, they've been trained. Some join our monthly maintenance plan ($200/month). Others contact us project-by-project. You're never locked in."
  },
  {
    question: "What makes you confident my site will convert better?",
    answer: "Because we've done this 100+ times and we measure results. Professional copy outperforms developer copy every time. Strategic design outperforms templates every time. We're confident because we have proof, not just promises."
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "1",
    title: "T&A Fragrancia",
    industry: "E-Commerce Perfume Brand",
    result: "+64% Increase in Sales",
    description: "We transformed T&A Fragrancia into a premium perfume destination. By optimizing the shopping experience and implementing conversion-focused design, we achieved a significant 64% increase in sales within months of launch.",
    beforeImage: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1774477115/screencapture-localhost-5173-2026-03-26-02_36_34_bstudo.png",
    afterImage: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1774477115/screencapture-localhost-5173-2026-03-26-02_36_34_bstudo.png",
    siteLink: "https://t-a-fragrancia.com" 
  },
  {
    id: "2",
    title: "Fluxoramedia",
    industry: "Music Marketing",
    result: "High-Performance Landing Page",
    description: "For Fluxoramedia, we built a high-performance marketing landing page tailored for Spotify and Apple Music artists. The design focuses on artist growth and professional visual storytelling to maximize streaming conversions.",
    beforeImage: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1774473769/screencapture-thefluxoramedia-site-2026-03-26-02_21_22_ilo28d.png",
    afterImage: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1774473769/screencapture-thefluxoramedia-site-2026-03-26-02_21_22_ilo28d.png",
    siteLink: "https://thefluxoramedia.site"
  },
  {
    id: "3",
    title: "kaebeauty",
    industry: "Skincare E-Commerce",
    result: "+39% Increase in Sales",
    description: "A comprehensive e-commerce overhaul for kaebeauty, a premium skincare brand. By refining the product education journey and shopping flow, we delivered a 39% increase in sales and enhanced brand loyalty.",
    beforeImage: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1774473612/screencapture-kaebeauty-netlify-app-2026-03-26-02_18_37_qjjcyb.png",
    afterImage: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1774473612/screencapture-kaebeauty-netlify-app-2026-03-26-02_18_37_qjjcyb.png",
    siteLink: "https://kaebeauty.netlify.app"
  }
];

export const PAIN_POINTS = [
  {
    title: "Template Trap",
    description: "Your site looks like everyone else's because it IS everyone else's. ThemeForest templates don't convert—they blend in.",
    icon: DollarSign
  },
  {
    title: "Developer-Written Copy",
    description: "Technical features don't sell. Benefits do. Your current copy lists what you do, not why customers should care.",
    icon: PenTool
  },
  {
    title: "Held Hostage",
    description: "Want to change a price? Update a photo? You're stuck emailing your developer and waiting days. That's not independence.",
    icon: Lock
  },
  {
    title: "The Ghost Act",
    description: "Paid upfront, got your site, then... silence. When bugs appear or questions arise, good luck getting responses.",
    icon: UserX
  }
];