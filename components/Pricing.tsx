import React, { useState, useEffect } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import { PRICING_TIERS } from '../constants';
import { Reveal } from './ui/Reveal';
import { Highlight } from './ui/Highlights';
import { PrimaryButton } from './ui/PrimaryButton';

export const Pricing: React.FC = () => {
  const [isPakistan, setIsPakistan] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. First check: Timezone fallback (very reliable for local testing)
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const offset = new Date().getTimezoneOffset(); // -300 for Pakistan
    
    if (tz === 'Asia/Karachi' || offset === -300) {
      setIsPakistan(true);
      setLoading(false);
      return;
    }

    // 2. Second check: API detection
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => {
        if (data.country_code === 'PK' || data.country === 'PK') {
          setIsPakistan(true);
        }
      })
      .catch(err => {
        console.error("Location detection failed:", err);
        // If API fails, we still rely on the timezone check done above
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="pricing" className="py-24 bg-dark">
      <div className="container mx-auto px-4 md:px-6">
        <Reveal className="text-center mb-16" width="100%">
          <h2 className="text-4xl font-serif mb-4">Or Choose a <Highlight type="paper">Ready-Made</Highlight> Package</h2>
          <p className="text-gray-400">Perfect for businesses that want proven combinations.</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {PRICING_TIERS.map((tier, index) => (
            <Reveal key={index} delay={index * 150} className="h-full">
              <div className={`
                relative h-full p-8 rounded-2xl border flex flex-col transition-all duration-300
                ${tier.badge 
                  ? 'bg-[#220a0a] border-red-500/50 shadow-[0_0_50px_rgba(220,38,38,0.2)] z-20 scale-[1.02] md:scale-105 hover:shadow-[0_0_80px_rgba(220,38,38,0.4)] ring-1 ring-red-500/30' 
                  : tier.isPopular 
                    ? 'bg-dark-card border-brand shadow-[0_0_30px_rgba(238,110,77,0.1)] z-10 hover:-translate-y-2' 
                    : 'bg-[#1a1a19] border-white/5 hover:border-white/20 hover:-translate-y-2'}
              `}>
                
                {/* Most Popular Badge */}
                {tier.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                    Most Popular
                  </div>
                )}
                
                {/* AI Powered Badge - Intense Fire Glow */}
                {tier.badge && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(220,38,38,0.6)] flex items-center gap-2 whitespace-nowrap z-30">
                    <Sparkles className="w-4 h-4 text-white animate-pulse" /> {tier.badge}
                  </div>
                )}

                {tier.badge && (
                  <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 to-transparent pointer-events-none rounded-2xl"></div>
                )}

                <h3 className={`text-xl font-bold mb-2 flex items-center gap-2 ${tier.badge ? 'text-red-200' : tier.isPopular ? 'text-brand' : 'text-gray-300'}`}>
                    {tier.name}
                </h3>
                
                <div className="flex items-baseline gap-1 mb-8 relative z-10 transition-all duration-500">
                  <span className={`text-gray-400 text-lg mr-1 ${tier.badge ? 'text-red-300' : ''}`}>
                    {isPakistan ? "Rs." : "$"}
                  </span>
                  <span className={`text-4xl font-serif ${tier.badge ? 'text-white drop-shadow-lg' : 'text-white'}`}>
                    {loading ? "..." : (isPakistan ? tier.pricePKR.toLocaleString() : tier.price.toLocaleString())}
                  </span>
                  <span className="text-gray-500 text-sm">/ project</span>
                </div>

                <div className="flex-1 relative z-10">
                   <p className="text-xs font-bold uppercase text-gray-500 mb-4 tracking-wider">Features</p>
                   <ul className="space-y-4 mb-8">
                    {tier.features.map((feature, i) => (
                      <li key={i} className={`flex items-start gap-3 text-sm group ${feature.included ? 'opacity-100' : 'opacity-40'}`}>
                        {/* Check or X Icon */}
                        <div className={`mt-0.5 min-w-[16px] transition-colors
                          ${feature.included 
                            ? (tier.badge ? 'text-red-500' : 'text-brand') 
                            : 'text-gray-600'}
                        `}>
                          {feature.included ? <Check className="w-4 h-4" strokeWidth={3} /> : <X className="w-4 h-4" />}
                        </div>
                        
                        {/* Text */}
                        <span className={`transition-colors
                          ${!feature.included ? 'line-through text-gray-500' : (tier.badge ? 'text-gray-200' : 'text-gray-300')}
                          ${feature.highlight && feature.included ? 'font-bold text-white' : ''}
                        `}>
                          {feature.text}
                          {feature.text.includes("N8N") && feature.included && (
                            <span className="block text-[10px] text-red-400 font-normal mt-0.5">Automate leads, CRM & emails</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10">
                  {tier.badge ? (
                    <PrimaryButton 
                      className="w-full py-4 bg-gradient-to-r from-red-700 to-orange-600 hover:from-red-600 hover:to-orange-500 shadow-[0_0_20px_rgba(220,38,38,0.4)] border border-red-400/30"
                      containerClassName="shadow-none bg-transparent p-0"
                    >
                      {tier.cta} <Sparkles className="w-4 h-4 ml-1" />
                    </PrimaryButton>
                  ) : tier.isPopular ? (
                    <PrimaryButton className="w-full py-4">
                      {tier.cta}
                    </PrimaryButton>
                  ) : (
                    <button className="w-full py-4 rounded-full font-bold transition-all duration-300 border text-white hover:bg-white/5 border-white/20">
                      {tier.cta}
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};