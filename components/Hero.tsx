import React, { useEffect } from 'react';
import { Phone, Monitor, Smartphone, Cpu, Megaphone, Star } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';
import { FlowButton } from './ui/FlowButton';
import LightRays from './ui/LightRays';

const HERO_IMAGES = [
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702941/screencapture-bellevoire-framer-website-2026-01-18-06_50_50_ls4q1j.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702941/screencapture-law-hub-framer-website-2026-01-18-06_58_02_ymsuik.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702941/screencapture-surfing-template-framer-website-2026-01-18-06_45_37_smjhm9.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768846846/screencapture-fluxer-aura-build-2026-01-19-23_07_53_rcrciq.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702941/screencapture-nivest-framlix-framer-website-2026-01-18-06_47_50_fhaqxf.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702940/screencapture-zooom-framer-website-2026-01-18-06_44_28_qzqoue.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768846844/screencapture-spectra-aura-build-2026-01-19-23_06_33_sykvz9.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702940/screencapture-artisan-coffee-65-aura-build-2026-01-18-07_07_31_siqvb2.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768846844/screencapture-luxury-estate-aura-build-2026-01-19-23_16_47_bewez3.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702938/screencapture-fosters-framer-website-2026-01-18-07_00_14_wkjumo.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702938/screencapture-berry-pay-aura-build-2026-01-18-07_11_36_nth4td.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768846844/screencapture-creative-digital-aura-build-2026-01-19-23_11_56_wqxasa.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702938/screencapture-financeflo-fintech-aura-build-2026-01-18-07_09_46_lxa4cy.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702938/screencapture-horizon-3d-experience-91-aura-build-2026-01-18-07_13_36_jjnlbk.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768702938/screencapture-groomify-framer-website-2026-01-18-06_53_03_ckxoan.png",
  "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768846844/screencapture-yuna-ai-saas-template-aura-build-2026-01-19-23_14_10_axjrwn.png"
];

export const Hero: React.FC = () => {
  // Re-initialize FlowBitz script when component mounts (handles SPA navigation)
  useEffect(() => {
    const scriptUrl = "https://cdn.jsdelivr.net/npm/flowbitz@latest/dist/flowbitz.umd.js";
    
    // Remove any existing script instances to force a clean reload
    const existingScripts = document.querySelectorAll(`script[src="${scriptUrl}"]`);
    existingScripts.forEach(script => script.remove());

    // Create and append the script again
    const script = document.createElement('script');
    script.src = scriptUrl;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Optional cleanup if needed, but keeping it usually helps prevent flash
    };
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex flex-col pt-24 md:pt-32 pb-0 overflow-hidden bg-dark">
      {/* Light Rays Background */}
      <div className="absolute inset-0 z-0">
         <LightRays
            raysOrigin="top-center"
            raysColor="#f2572b"
            raysSpeed={1}
            lightSpread={3}
            rayLength={3}
            followMouse={true}
            mouseInfluence={0.4}
            noiseAmount={0}
            distortion={0}
            pulsating={false}
            fadeDistance={1}
            saturation={2}
          />
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-brand rounded-full filter blur-[80px] md:blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-brand-dark rounded-full filter blur-[80px] md:blur-[120px] translate-y-1/2 -translate-x-1/2"></div>
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center flex-grow justify-center md:justify-start w-full">
        
        {/* Text Content */}
        <div className="space-y-4 md:space-y-8 max-w-5xl text-center mx-auto mb-6 md:mb-16 w-full">
          
          {/* Trust Badge */}
          <div className="inline-flex flex-col items-center animate-fade-in-up">
            <h3 className="text-lg md:text-2xl font-medium text-white leading-tight">
              Trusted by <span className="text-brand font-serif italic text-xl md:text-3xl">150+ Clients</span>
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-3 h-3 md:w-5 md:h-5 fill-brand text-brand" />
                ))}
              </div>
              <span className="text-white font-bold text-xs md:text-base">5.0/5</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif leading-[1.1] font-medium text-white px-2">
            Your Digital Presence Isn't Converting.<br/>
            <span 
              className="italic pr-2" 
              {...{
                "wb-component": "shiny-text",
                "wb-speed": "2",
                "wb-text-color": "#f2572b",
                "wb-shine-color": "#ff9070"
              } as any}
            >
              We Fix That.
            </span>
          </h1>

          {/* Service Badges - 2x2 Grid on Mobile, Flex on Desktop */}
          <div className="grid grid-cols-2 md:flex md:flex-wrap justify-center items-center gap-2 md:gap-3 w-full max-w-[340px] md:max-w-none mx-auto">
            <div className="flex items-center justify-center gap-1.5 px-3 py-2 md:px-4 md:py-2 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm text-gray-300 hover:border-brand/30 transition-colors w-full md:w-auto">
              <Monitor className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand shrink-0" />
              <span>Webdev</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 px-3 py-2 md:px-4 md:py-2 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm text-gray-300 hover:border-brand/30 transition-colors w-full md:w-auto">
              <Smartphone className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand shrink-0" />
              <span>Apps Dev</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 px-3 py-2 md:px-4 md:py-2 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm text-gray-300 hover:border-brand/30 transition-colors w-full md:w-auto">
              <Cpu className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand shrink-0" />
              <span>Software Dev</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 px-3 py-2 md:px-4 md:py-2 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm text-gray-300 hover:border-brand/30 transition-colors w-full md:w-auto">
              <Megaphone className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand shrink-0" />
              <span>Marketing</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center pt-4 md:pt-4 w-full px-4">
            <PrimaryButton 
               onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
               className="py-3 md:py-4 px-6 md:px-8 text-sm md:text-base w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 md:w-5 md:h-5" />
              Book Call Now
            </PrimaryButton>
            
            {/* Desktop Button */}
            <div className="hidden md:block">
              <FlowButton 
                text="View Our Work"
                onClick={() => document.getElementById('case-studies')?.scrollIntoView({ behavior: 'smooth' })}
                className="py-3 md:py-4 px-6 md:px-8 text-sm md:text-base rounded-full hover:rounded-full"
              />
            </div>

            {/* Mobile Text Link */}
            <button
               onClick={() => document.getElementById('case-studies')?.scrollIntoView({ behavior: 'smooth' })}
               className="md:hidden mt-2 text-sm font-medium text-white underline decoration-brand decoration-2 underline-offset-4 hover:text-brand transition-colors"
            >
              View Our Work
            </button>
          </div>
          
          {/* Features - Wrapped and centered to fit margins */}
          <div className="w-full pt-4 px-2 md:px-0">
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 md:gap-8 text-[10px] md:text-sm text-gray-500 mx-auto">
              <span className="flex items-center gap-1.5 md:gap-2 whitespace-nowrap"><div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-brand"></div> In-house senior developers</span>
              <span className="flex items-center gap-1.5 md:gap-2 whitespace-nowrap"><div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-brand"></div> Launch in 5 weeks</span>
              <span className="flex items-center gap-1.5 md:gap-2 whitespace-nowrap"><div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-brand"></div> 2 weeks support included</span>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Section - Full Width */}
      <div className="w-full relative mt-auto pb-4 md:pb-0">
        {/* Gradient Masks */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none"></div>
        
        {/* Bottom Blur Effect */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-16 md:h-32 z-20 pointer-events-none backdrop-blur-[6px]"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, black 80%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 80%)'
          }}
        ></div>
        <div className="absolute bottom-0 left-0 right-0 h-16 md:h-32 bg-gradient-to-t from-dark via-dark/90 to-transparent z-20 pointer-events-none"></div>

        {/* Marquee Track */}
        <div className="w-full overflow-hidden">
            <div className="flex gap-4 md:gap-8 w-max animate-marquee pb-0">
              {/* First set of images */}
              {HERO_IMAGES.map((img, i) => (
                <div key={`set1-${i}`} className="h-[160px] md:h-[350px] w-auto rounded-xl md:rounded-2xl overflow-hidden border border-brand/50 relative group flex-shrink-0 shadow-2xl">
                  <img src={img} alt={`Project ${i + 1}`} className="h-full w-auto object-cover" />
                  <div className="absolute inset-0 bg-brand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"></div>
                </div>
              ))}
              
              {/* Second set of images for seamless loop */}
              {HERO_IMAGES.map((img, i) => (
                <div key={`set2-${i}`} className="h-[160px] md:h-[350px] w-auto rounded-xl md:rounded-2xl overflow-hidden border border-brand/50 relative group flex-shrink-0 shadow-2xl">
                  <img src={img} alt={`Project ${i + 1} clone`} className="h-full w-auto object-cover" />
                  <div className="absolute inset-0 bg-brand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"></div>
                </div>
              ))}
            </div>
        </div>
      </div>
    </section>
  );
};