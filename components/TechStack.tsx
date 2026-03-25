import React from 'react';

// Configuration for all logos
const LOGOS = [
  {
    name: "Alibaba Cloud",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768690416/alibabacloud-text_hkn8cu.png",
  },
  {
    name: "AWS",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768690384/aws_f5rdu1.png",
    className: "h-8 md:h-12",
  },
  {
    name: "GitHub",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768690316/github-text_mjfcxj.png",
  },
  {
    name: "Vercel",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768690228/vercel-text_popvif.png",
  },
  {
    name: "IBM",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768690191/ibm-text_sqqog8.png",
    className: "h-8 md:h-11",
  },
  {
    name: "Cloudflare",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768690109/cloudflare-text_vxh2yc.png",
  },
  {
    name: "Google Cloud",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768690069/googlecloud-brand_sno6no.png",
  },
  {
    name: "Azure",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768690022/azure-text_xcqtzz.png",
  },
  {
    name: "OpenRouter",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768689990/openrouter-text_vvrujd.png",
  },
  {
    name: "Oracle",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768689557/oracle-6_n0ndwh.svg",
    className: "h-4 md:h-5",
  },
  {
    name: "Netlify",
    url: "https://res.cloudinary.com/dacyy7rkn/image/upload/v1768688832/Netlify_logo__2.svg_vztqlm.png",
    className: "h-8 md:h-11",
  }
];

export const TechStack: React.FC = () => {
  return (
    <section className="bg-dark py-4 border-b border-white/5 overflow-hidden relative border-t border-white/5">
      <div className="absolute inset-0 bg-brand/5 pointer-events-none"></div>
      
      {/* Gradient fade on sides */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none"></div>

      <div className="flex gap-16 md:gap-24 w-max animate-marquee items-center">
        {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
          <div 
            key={`${logo.name}-${i}`} 
            className={`relative flex items-center justify-center ${logo.className || "h-6 md:h-8"}`}
          >
            {/* Invisible image to maintain aspect ratio and size */}
            <img 
              src={logo.url} 
              alt={logo.name}
              className="h-full w-auto opacity-0"
            />
            
            {/* Colored Mask Overlay */}
            <div 
              className="absolute inset-0 bg-brand"
              style={{
                maskImage: `url(${logo.url})`,
                maskSize: 'contain',
                maskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskImage: `url(${logo.url})`,
                WebkitMaskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center'
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
