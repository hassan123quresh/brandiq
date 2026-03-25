import React from 'react';
import { Reveal } from './ui/Reveal';
import { Highlight } from './ui/Highlights';

export const Results: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-dark relative overflow-hidden border-t border-white/5">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <Reveal width="100%" className="mb-12 md:mb-20 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-7xl font-serif mb-6 md:mb-8 leading-[1.1]">
              Stop competing on price.<br/>
              Start competing on <span className="text-brand relative inline-block">
                Value
                <svg className="absolute w-full h-2 md:h-3 -bottom-1 left-0 text-brand" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" /></svg>
              </span>.
            </h2>
            <p className="text-base sm:text-lg md:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
              We don't just build websites. We engineer digital assets that dominate markets and turn visitors into revenue.
            </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 max-w-7xl mx-auto">
            {/* Card 1 */}
            <Reveal width="100%" delay={0} className="h-full">
                <div className="bg-[#1a1a19] p-4 md:p-8 rounded-xl md:rounded-2xl border border-brand h-full flex flex-col justify-between shadow-lg">
                    <div className="mb-4 md:mb-8 relative">
                        <span className="text-3xl md:text-6xl font-bold text-white tracking-tighter relative z-10">+340%</span>
                         {/* Decor: Underline */}
                        <svg className="absolute -bottom-2 md:-bottom-3 left-0 w-20 md:w-32 h-3 md:h-4 text-brand opacity-80" viewBox="0 0 100 15" preserveAspectRatio="none">
                            <path d="M2 5 Q 50 12 98 5" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs md:text-base text-gray-400 font-medium leading-relaxed">Increase in conversion rate for e-commerce clients.</p>
                    </div>
                </div>
            </Reveal>

            {/* Card 2 */}
             <Reveal width="100%" delay={100} className="h-full">
                <div className="bg-[#1a1a19] p-4 md:p-8 rounded-xl md:rounded-2xl border border-brand h-full flex flex-col justify-between shadow-lg">
                    <div className="mb-4 md:mb-8 relative w-fit">
                        <span className="text-3xl md:text-6xl font-bold text-white tracking-tighter relative z-10">520%</span>
                         {/* Decor: Circle */}
                        <svg className="absolute -top-3 -left-3 md:-top-4 md:-left-4 w-[130%] h-[140%] text-brand opacity-80" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M10,50 Q15,10 50,15 T90,50 T50,90 T10,50 M12,50 Q15,15 50,18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs md:text-base text-gray-400 font-medium leading-relaxed">Increase in demo requests within 60 days.</p>
                    </div>
                </div>
            </Reveal>

             {/* Card 3 */}
             <Reveal width="100%" delay={200} className="h-full">
                <div className="bg-[#1a1a19] p-4 md:p-8 rounded-xl md:rounded-2xl border border-brand h-full flex flex-col justify-between shadow-lg">
                    <div className="mb-4 md:mb-8 relative w-fit">
                        <span className="text-3xl md:text-6xl font-bold text-white tracking-tighter relative z-10">0</span>
                        {/* Decor: Sparkle/Asterisk */}
                        <span className="absolute -top-2 -right-4 md:-right-8 text-brand text-2xl md:text-4xl animate-pulse-slow">*</span>
                         <svg className="absolute -bottom-2 left-0 w-full h-1 md:h-2 text-brand" viewBox="0 0 50 5">
                            <line x1="0" y1="2" x2="50" y2="2" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                         </svg>
                    </div>
                    <div>
                        <p className="text-xs md:text-base text-gray-400 font-medium leading-relaxed">Regrets. Hidden fees. Vendor lock-in. You own everything.</p>
                    </div>
                </div>
            </Reveal>

             {/* Card 4 */}
             <Reveal width="100%" delay={300} className="h-full">
                <div className="bg-[#1a1a19] p-4 md:p-8 rounded-xl md:rounded-2xl border border-brand h-full flex flex-col justify-between shadow-lg">
                    <div className="mb-4 md:mb-8 relative w-fit">
                        <span className="text-3xl md:text-6xl font-bold text-white tracking-tighter relative z-10">+215%</span>
                         {/* Decor: Chart/Growth */}
                        <svg className="absolute -top-1 -right-4 md:-top-2 md:-right-8 w-10 h-10 md:w-16 md:h-16 text-brand opacity-80" viewBox="0 0 50 50" preserveAspectRatio="none">
                             <path d="M5,45 L15,35 L25,40 L45,10" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                             <path d="M45,10 L45,20 M45,10 L35,10" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs md:text-base text-gray-400 font-medium leading-relaxed">Increase in website traffic and qualified visitors.</p>
                    </div>
                </div>
            </Reveal>
        </div>

        <Reveal width="100%" className="mt-12 md:mt-20 text-center">
             <h3 className="text-lg md:text-3xl font-serif text-white tracking-wide">
                Premium Pricing. Premium Results. <Highlight type="underline">Zero Regrets</Highlight>.
             </h3>
        </Reveal>
      </div>
    </section>
  );
};