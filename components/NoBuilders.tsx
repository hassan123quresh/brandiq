import React from 'react';
import { Reveal } from './ui/Reveal';
import { Highlight } from './ui/Highlights';

export const NoBuilders: React.FC = () => {
  const platforms = [
    { 
      name: "WordPress", 
      url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768745548/wordpress-blue-1_dgpxrg.png",
      className: "h-14 md:h-24", // Increased size as requested
      strokeWidth: "2.5" // Adjusted stroke for visual consistency
    },
    { 
      name: "Wix", 
      url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768744029/Wix.com_Logo_fpgpeu.png",
      className: "h-8 md:h-12",
      strokeWidth: "3"
    },
    { 
      name: "Shopify", 
      url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768743998/Shopify_logo_2018.svg_u4xmyt.png",
      className: "h-10 md:h-14",
      strokeWidth: "3"
    },
    { 
      name: "Canva", 
      url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768743885/canva-logo-2-1_si41ig.png",
      className: "h-8 md:h-12",
      strokeWidth: "3"
    }
  ];

  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[200px] bg-brand/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <Reveal width="100%">
          <div className="flex flex-col items-center text-center">
             
             <h2 className="text-4xl md:text-5xl font-serif mb-16 leading-tight">
               We <Highlight type="paper">Reject</Highlight> Limited Platforms
             </h2>
             
             {/* Grid layout: 2 columns on mobile (2 rows), 4 columns on desktop (1 row) */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-24 mb-16 w-full max-w-5xl items-center justify-items-center">
                {platforms.map((platform, i) => (
                  <div key={i} className="relative group select-none flex items-center justify-center p-2">
                    {/* Logo in White - brightness-0 invert makes it solid white. Static full opacity. */}
                    <img 
                      src={platform.url} 
                      alt={platform.name}
                      className={`w-auto object-contain brightness-0 invert opacity-100 ${platform.className}`} 
                    />
                    
                    {/* Handmade Strikethrough SVG */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                       <svg 
                         viewBox="0 0 140 60" 
                         className="w-[120%] h-[120%] text-brand overflow-visible drop-shadow-[0_2px_8px_rgba(238,110,77,0.5)]" 
                         preserveAspectRatio="none"
                       >
                          {/* Pen stroke effect - centered and lighter weight */}
                          <path 
                            d="M10,32 Q70,25 130,30" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth={platform.strokeWidth} 
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="opacity-90"
                          />
                       </svg>
                    </div>
                  </div>
                ))}
             </div>

             <h3 className="text-2xl md:text-3xl text-gray-200 max-w-4xl font-serif leading-tight">
               We build your <span className="italic">whole website</span> on <span className="text-brand font-sans font-bold not-italic">Professional Full-Stack</span> code.
             </h3>
             <p className="mt-4 text-gray-500 text-sm md:text-base">No templates. No limitations. Just performance.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};