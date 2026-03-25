import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from './Hero';
import { Differentiators, ServicesGrid, Timeline, CaseStudies, FAQ } from './ContentSections';

import { Pricing } from './Pricing';
import { Reveal } from './ui/Reveal';
import { Highlight } from './ui/Highlights';
import { PrimaryButton } from './ui/PrimaryButton';
import { TechStack } from './TechStack';
import { NoBuilders } from './NoBuilders';
import { ExternalTools } from './ExternalTools';
import { Results } from './Results';
import { Crown, TrendingUp, Unlock, Edit3, Settings, ShieldCheck, Zap, User } from 'lucide-react';

export const Home: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Small timeout to ensure DOM is rendered (especially if coming from another route)
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);



  const scrollToContact = () => {
    // Since this button is on the Home page, we might want to navigate to /contact
    // But based on context in the final CTA, it says "Schedule Strategy Call", usually linking to Contact page.
    window.location.href = '/contact'; 
  };

  return (
    <>
      <Hero />
      <TechStack />
      <NoBuilders />
      <Differentiators />
      <Results />
      <ExternalTools />
      <Pricing />
      <div id="process">
        <Timeline />
      </div>
      <CaseStudies />
      <div id="services">
        <ServicesGrid />
      </div>
      
      {/* FAQ Section */}
      <div id="faq">
        <FAQ />
      </div>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#2a2a29] via-[#1a1a19] to-black"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[120%] max-w-5xl h-[800px] bg-brand/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-70"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,black)] opacity-80"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <Reveal width="100%">
            <h2 className="text-3xl md:text-6xl font-serif mb-8">Your Competitors Aren't Waiting. <br/> <Highlight type="paper">Why Are You?</Highlight></h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Every day without a professional digital presence is money left on the table. Let's build something that pays for itself.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <PrimaryButton 
                onClick={scrollToContact}
                className="px-10 py-5 text-lg"
              >
                Book Strategy Call
              </PrimaryButton>

            </div>
            <div className="mt-12 flex justify-center gap-8 text-sm text-gray-500">
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand"></div> 14-day price lock</span>
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand"></div> No Hidden Fees</span>
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand"></div> Launch in 5 weeks</span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};