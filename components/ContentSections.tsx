import React, { useState } from 'react';
import { ChevronDown, ArrowRight, ExternalLink, Monitor, Smartphone, Cpu, Megaphone, Palette, ShieldCheck, TrendingUp, Zap, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQS, CASE_STUDIES } from '../constants';
import { Reveal } from './ui/Reveal';
import { Highlight } from './ui/Highlights';

// --- Social Proof ---
export const SocialProof: React.FC = () => null;

// --- Differentiators ---
export const Differentiators: React.FC = () => (
  <section className="py-16 md:py-32 bg-dark relative overflow-hidden">
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/5 rounded-full filter blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <Reveal className="mb-12 md:mb-20 text-center" width="100%">
        <h2 className="text-3xl md:text-5xl font-serif mb-4 md:mb-6">Why Businesses <Highlight type="paper">Choose Us</Highlight></h2>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">Because cheap developers create expensive problems.</p>
      </Reveal>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 max-w-7xl mx-auto">
        {[
          {
            title: "Full-Stack Mastery, Zero Outsourcing",
            desc: "Web. Mobile. Software. Built in-house by senior developers. No offshore surprises at 3 AM."
          },
          {
            title: "We Write Copy That Actually Sells",
            desc: "Our team includes conversion copywriters who speak to customers—not just describe features."
          },
          {
            title: "You Control Everything With CMS",
            desc: "Update content and images yourself without calling us. You are never held hostage again."
          },
          {
            title: "We Don't Ghost After Launch",
            desc: "2 weeks of dedicated post-launch support included. We answer within 4 hours."
          }
        ].map((item, i) => (
          <Reveal key={i} delay={i * 100} className="h-full">
            <div className="h-full bg-dark-card p-6 md:p-12 rounded-2xl flex flex-col md:flex-row items-start gap-4 md:gap-8 border border-white/5">
               <div className="text-5xl md:text-8xl font-serif font-bold text-brand leading-none shrink-0 opacity-100 select-none mb-2 md:mb-0">
                 0{i + 1}
               </div>
              <div className="pt-0 md:pt-2">
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white leading-tight">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm md:text-lg">{item.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// --- Services Grid ---

export const ServicesGrid: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-dark-lighter relative overflow-hidden">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(#171717 1px, transparent 1px), linear-gradient(90deg, #171717 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}
      ></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <Reveal className="text-center mb-10 md:mb-20" width="100%">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Expertise That <Highlight type="paper">Drives Revenue</Highlight></h2>
          <p className="text-gray-400 text-lg">Everything you need to grow your digital presence, under one roof.</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
            
            {/* Card 1: Web & Mobile - Orange - "Partner Up" Style */}
            <div className="col-span-1 md:col-span-2 row-span-1 bg-brand rounded-[2rem] p-6 md:p-12 relative overflow-hidden group min-h-[300px] md:min-h-[400px] flex flex-col justify-between shadow-2xl">
                {/* Decoration: Subtle geometric shapes instead of image */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
                
                <div className="relative z-10">
                    <h3 className="text-4xl md:text-5xl font-black text-white uppercase leading-[0.9] mb-6">WEBSITES & APPS<br/><span className="text-black/80">BUILT TO PERFORM</span></h3>
                    <p className="text-white/90 font-medium max-w-lg text-lg leading-relaxed">
                        Stop losing customers to slow, clunky templates. We build lightning-fast websites and mobile apps that look premium and work flawlessly on every device.
                    </p>
                </div>

                <div className="relative z-10 flex flex-wrap gap-3 mt-8">
                     <div className="bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full text-white font-bold text-sm flex items-center gap-2 border border-white/20 hover:bg-white/30 transition-colors">
                        <Monitor className="w-4 h-4" strokeWidth={3} /> Custom Websites
                     </div>
                     <div className="bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full text-white font-bold text-sm flex items-center gap-2 border border-white/20 hover:bg-white/30 transition-colors">
                        <Smartphone className="w-4 h-4" strokeWidth={3} /> iOS & Android Apps
                     </div>
                     <div className="bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full text-white font-bold text-sm flex items-center gap-2 border border-white/20 hover:bg-white/30 transition-colors">
                        <Zap className="w-4 h-4" strokeWidth={3} /> High Performance
                     </div>
                </div>
            </div>

            {/* Card 2: Marketing - Dark Card - "Stake Easy" Style */}
            <div className="col-span-1 md:col-span-1 row-span-1 bg-[#1a1a19] rounded-[2rem] p-6 md:p-8 relative overflow-hidden border border-white/5 flex flex-col shadow-xl">
                <div className="mb-6">
                    <h3 className="text-2xl font-black text-white uppercase leading-none mb-3">TRAFFIC &<br/><span className="text-brand">LEADS</span></h3>
                    <p className="text-gray-400 text-sm">Don't just launch. Grow.</p>
                </div>
                
                <div className="mt-auto space-y-3">
                    <div className="bg-dark-card p-3 rounded-xl flex items-center justify-between group cursor-default hover:bg-white/5 transition-colors border border-white/5">
                        <div className="flex items-center gap-3">
                            <div className="bg-brand/10 p-1.5 rounded-lg text-brand"><TrendingUp className="w-4 h-4" /></div>
                            <span className="text-sm font-semibold text-gray-300">SEO Dominance</span>
                        </div>
                    </div>
                    <div className="bg-dark-card p-3 rounded-xl flex items-center justify-between group cursor-default hover:bg-white/5 transition-colors border border-white/5">
                        <div className="flex items-center gap-3">
                            <div className="bg-brand/10 p-1.5 rounded-lg text-brand"><Megaphone className="w-4 h-4" /></div>
                            <span className="text-sm font-semibold text-gray-300">Paid Advertising</span>
                        </div>
                    </div>
                    <div className="bg-dark-card p-3 rounded-xl flex items-center justify-between group cursor-default hover:bg-white/5 transition-colors border border-white/5">
                         <div className="flex items-center gap-3">
                            <div className="bg-brand/10 p-1.5 rounded-lg text-brand"><PenTool className="w-4 h-4" /></div>
                            <span className="text-sm font-semibold text-gray-300">Copywriting</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Card 3: Tech - Black - "Technology" Style */}
            <div className="col-span-1 md:col-span-1 row-span-1 bg-black rounded-[2rem] p-6 md:p-8 border border-white/10 flex flex-col group shadow-xl relative overflow-hidden">
                 <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 
                 {/* Header */}
                 <div className="relative z-10 mb-8">
                   <div className="w-12 h-12 rounded-xl bg-dark-card flex items-center justify-center mb-4 border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                       <Cpu className="w-6 h-6 text-brand" />
                   </div>
                   <h3 className="text-xl font-bold text-white uppercase mb-2">CUSTOM SOFTWARE</h3>
                   <p className="text-gray-500 text-sm">Tailored tools to automate your business.</p>
                 </div>

                 {/* List of features to "fill" the box */}
                 <div className="relative z-10 space-y-3 mt-auto">
                    {[
                      "Internal Dashboards",
                      "Customer Portals",
                      "SaaS Development",
                      "API Integrations"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand"></div>
                        {item}
                      </div>
                    ))}
                 </div>
                 
                 {/* Decorative Code Background */}
                 <div className="absolute right-[-20px] bottom-[-20px] opacity-10 pointer-events-none select-none">
                    <Cpu className="w-48 h-48 text-white" />
                 </div>
            </div>

            {/* Card 4: Design - Consistent Color & Micro-interaction */}
            <div className="col-span-1 md:col-span-2 row-span-1 bg-[#1a1a19] rounded-[2rem] p-6 md:p-8 border border-white/5 relative overflow-hidden flex flex-col md:flex-row items-center shadow-xl group hover:border-brand/30 transition-all duration-500">
                 {/* Subtle Glow Background */}
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-brand/10 transition-colors duration-500"></div>
                 
                 <div className="relative z-10 flex-1">
                     <h3 className="text-3xl font-black text-white uppercase mb-3 leading-none">WORLD-CLASS<br/><span className="text-brand">DESIGN</span></h3>
                     <p className="text-gray-400 max-w-sm mb-6 text-sm md:text-base">First impressions define your value. We create brand identities and visuals that make you look like the market leader.</p>
                     
                     <div className="flex flex-wrap gap-4">
                         <div className="flex items-center gap-2 text-white font-bold text-sm bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 group-hover:border-brand/30 transition-colors"><Palette className="w-4 h-4 text-brand"/> Brand Identity</div>
                         <div className="flex items-center gap-2 text-white font-bold text-sm bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 group-hover:border-brand/30 transition-colors"><Monitor className="w-4 h-4 text-brand"/> UI/UX Design</div>
                     </div>
                 </div>
                 
                 <div className="relative z-10 w-40 hidden md:flex justify-center items-center">
                     <div className="relative w-24 h-24 border-4 border-white/10 group-hover:border-brand rounded-full flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 bg-[#1a1a19]">
                        <span className="font-serif italic text-3xl font-bold text-white group-hover:text-brand transition-colors duration-300">Aa</span>
                     </div>
                 </div>
            </div>
        </div>
      </div>
    </section>
  );
};

// --- Timeline ---
export const Timeline: React.FC = () => (
  <section className="py-24 bg-dark relative overflow-hidden">
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <Reveal className="mb-16 text-center" width="100%">
        <h2 className="text-4xl font-serif mb-4">What Happens After You <Highlight type="paper">Invest</Highlight></h2>
        <p className="text-gray-400">Complete transparency. You'll know exactly what's happening every step of the way.</p>
      </Reveal>

      <div className="relative max-w-4xl mx-auto">
        <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand to-dark-card"></div>
        
        {[
          { week: "Week 1", title: "Discovery & Strategy", desc: "Kick-off call within 24 hours. Competitor analysis, sitemap & user flow strategy." },
          { week: "Week 2-3", title: "Design & Development", desc: "Custom mockups. Feedback incorporated. Code begins. Staging site access provided." },
          { week: "Week 4", title: "Content & Refinement", desc: "Professional copywriting meets custom design. CMS training session." },
          { week: "Week 5", title: "Launch & Support", desc: "Comprehensive testing. SEO verification. Launch day. 2 weeks support begins." }
        ].map((phase, i) => (
          <Reveal key={i} width="100%">
            <div className={`flex flex-col md:flex-row items-center mb-12 relative ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
              
              <div className={`w-full md:w-1/2 px-6 pl-12 md:pl-6 md:px-12 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <span className="text-brand font-mono text-sm font-bold tracking-wider mb-2 block">{phase.week}</span>
                <h3 className="text-2xl font-bold text-white mb-2">{phase.title}</h3>
                <p className="text-gray-400">{phase.desc}</p>
              </div>

              <div className="absolute left-0 md:left-1/2 w-10 h-10 -translate-x-0 md:-translate-x-1/2 flex items-center justify-center bg-dark border-4 border-dark-card rounded-full z-10 shadow-[0_0_15px_rgba(238,110,77,0.5)]">
                <div className="w-3 h-3 bg-brand rounded-full"></div>
              </div>

              <div className="w-full md:w-1/2 hidden md:block"></div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// --- Case Studies ---
export const CaseStudies: React.FC = () => (
  <section id="case-studies" className="py-24 bg-dark-lighter">
    <div className="container mx-auto px-4 md:px-6">
      <Reveal className="mb-16 text-center" width="100%">
        <h2 className="text-4xl font-serif mb-6">Results That Speak <Highlight type="paper">Louder</Highlight> Than Promises</h2>
        <p className="text-gray-400">Real businesses. Real growth. Real numbers.</p>
      </Reveal>

      <div className="space-y-24">
        {CASE_STUDIES.map((study, i) => (
           <Reveal key={study.id} width="100%">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center group">
            <div className={`relative rounded-xl overflow-hidden shadow-2xl border border-white/10 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="absolute inset-0 bg-brand/20 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
              <img src={study.afterImage} alt={study.title} className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700" />
            </div>
            
            <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="inline-block px-3 py-1 border border-brand/30 rounded-full text-brand text-xs font-bold mb-4">
                {study.industry}
              </div>
              <h3 className="text-3xl font-serif mb-4 text-white">{study.title}</h3>
              <div className="text-4xl font-bold text-brand mb-6">{study.result}</div>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                {study.description}
              </p>
              <a 
                href={study.siteLink || "#"} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white hover:text-brand transition-colors font-medium border-b border-transparent hover:border-brand pb-1 w-fit"
              >
                View Site <ArrowRight className="w-4 h-4" />
              </a>
            </div>
             </div>
           </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// --- FAQ ---
export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-dark">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <Reveal className="text-center mb-16" width="100%">
          <h2 className="text-4xl font-serif mb-4"><Highlight type="paper">Questions</Highlight> You're Probably Asking</h2>
          <p className="text-gray-400">Honest answers. No sales fluff.</p>
        </Reveal>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <Reveal key={index} delay={index * 50} width="100%">
              <div className="border border-white/10 rounded-lg bg-dark-card overflow-hidden">
                <button
                  className="w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none group"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className={`text-lg font-medium transition-colors ${openIndex === index ? 'text-brand' : 'text-white group-hover:text-gray-300'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-brand' : ''}`} />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-8 pb-8 text-gray-400 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Footer ---

export const Footer: React.FC = () => (
  <footer className="bg-[#151514] text-white pt-20 pb-10 border-t border-white/5">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6 group cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <img 
              src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1774469446/Slydodev_zhrfxf.png" 
              alt="BrandIQDev Logo" 
              className="h-8 w-auto transition-all duration-300 group-hover:scale-105"
              style={{ 
                filter: 'invert(48%) sepia(87%) saturate(2852%) hue-rotate(341deg) brightness(98%) contrast(93%) drop-shadow(0 0 10px rgba(242, 87, 43, 0.4)) drop-shadow(0 4px 6px rgba(0, 0, 0, 0.5))' 
              }}
            />
            <h2 className="text-2xl font-serif font-bold">BrandIQDev</h2>
          </div>
          <p className="text-gray-500 max-w-md mb-8">
            Premium development. Real results.
          </p>
          <div className="flex gap-4">
            {['Twitter', 'LinkedIn', 'Instagram', 'GitHub'].map(social => (
              <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand hover:text-white transition-all">
                <ExternalLink className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="font-bold mb-6 text-gray-300">Services</h3>
          <ul className="space-y-4 text-gray-500 text-sm">
            {['Web Development', 'Mobile App Development', 'Custom Software', 'Brand Identity', 'Professional Copywriting', 'CMS Integration'].map(item => (
              <li key={item}>
                <Link to={{ pathname: '/', hash: 'services' }} className="hover:text-brand transition-colors text-left">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-6 text-gray-300">Company</h3>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li><Link to="/" className="hover:text-brand transition-colors text-left">About Us</Link></li>
            <li><Link to={{ pathname: '/', hash: 'process' }} className="hover:text-brand transition-colors text-left">Our Process</Link></li>
            <li><Link to={{ pathname: '/', hash: 'case-studies' }} className="hover:text-brand transition-colors text-left">Case Studies</Link></li>
            <li><Link to="/contact" className="hover:text-brand transition-colors text-left">Contact</Link></li>
            <li><Link to={{ pathname: '/', hash: 'faq' }} className="hover:text-brand transition-colors text-left">FAQs</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
        <p>&copy; {new Date().getFullYear()} BrandIQDev. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-gray-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-400 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </div>
  </footer>
);