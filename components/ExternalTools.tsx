import React from 'react';
import { Reveal } from './ui/Reveal';
import { Highlight } from './ui/Highlights';

export const ExternalTools: React.FC = () => {
  const tools = [
    { 
      name: "Google Search Console", 
      url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768836329/63108a5d62ead989f3ce5081_google_search_console_logo_jmxax3.svg",
      className: "h-10 md:h-12"
    },
    { 
      name: "Google Analytics", 
      url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768835979/Logo_Google_Analytics.svg_r4wnym.png",
      className: "h-10 md:h-14" 
    },
    { 
      name: "Figma", 
      url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768836771/pngwing.com_1_xzpktl_ps7ty2.png",
      className: "h-10 md:h-12"
    },
    { 
      name: "Semrush", 
      url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768836773/pngwing.com_okwjqn_wqbb3f.png",
      className: "h-10 md:h-12"
    }
  ];

  return (
    <section className="pt-8 pb-16 md:pb-24 bg-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[200px] bg-brand/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <Reveal width="100%">
          <div className="flex flex-col items-center text-center">
             
             <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-gray-200">
               Powered by <Highlight type="paper">Data & Design</Highlight>
             </h2>
             <p className="text-lg text-gray-500 mb-16 max-w-2xl">
               We don't guess. We validate every decision with enterprise-grade analytics, market intelligence, and design infrastructure.
             </p>
             
             {/* Grid layout - opacity removed to make them static */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-24 w-full max-w-5xl items-center justify-items-center">
                {tools.map((tool, i) => (
                  <div key={i} className="relative group select-none flex items-center justify-center p-2">
                    {/* Logo in White - brightness-0 invert makes it solid white */}
                    <img 
                      src={tool.url} 
                      alt={tool.name}
                      className={`w-auto object-contain brightness-0 invert opacity-100 ${tool.className}`} 
                    />
                  </div>
                ))}
             </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};