import React from 'react';
import { Mail, MapPin, Phone, Send, ArrowRight } from 'lucide-react';
import { Reveal } from './ui/Reveal';
import { Highlight } from './ui/Highlights';
import { PrimaryButton } from './ui/PrimaryButton';

export const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-dark relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/5 rounded-full filter blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-dark/5 rounded-full filter blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <Reveal className="mb-16 text-center max-w-3xl mx-auto" width="100%">
          <h1 className="text-5xl md:text-6xl font-serif mb-6">Let's Start a <Highlight type="paper">Conversation</Highlight></h1>
          <p className="text-xl text-gray-400">
            Ready to transform your digital presence? We're currently accepting new projects for Q3.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <Reveal width="100%" className="h-full">
            <div className="bg-[#1a1a19] border border-white/10 rounded-3xl p-8 md:p-12 h-full flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div>
                <h3 className="text-2xl font-serif text-white mb-8">Contact Information</h3>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-dark-card border border-white/10 flex items-center justify-center shrink-0 text-brand">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Email Us</p>
                      <a href="mailto:hello@brandiqdev.agency" className="text-xl text-white hover:text-brand transition-colors font-medium">hello@brandiqdev.agency</a>
                      <p className="text-sm text-gray-500 mt-1">Replies within 4 hours.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-dark-card border border-white/10 flex items-center justify-center shrink-0 text-brand">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Call Us</p>
                      <a href="tel:+15550123456" className="text-xl text-white hover:text-brand transition-colors font-medium">+1 (555) 012-3456</a>
                      <p className="text-sm text-gray-500 mt-1">Mon-Fri, 9am - 6pm EST</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-dark-card border border-white/10 flex items-center justify-center shrink-0 text-brand">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Office</p>
                      <p className="text-xl text-white font-medium">1200 Digital Blvd, Suite 400</p>
                      <p className="text-gray-400">Austin, TX 78701</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/5">
                <p className="text-gray-400 text-sm mb-4">Follow us for updates</p>
                <div className="flex gap-4">
                   {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                     <a key={social} href="#" className="text-white hover:text-brand transition-colors font-medium text-sm flex items-center gap-1 group/link">
                       {social} <ArrowRight className="w-3 h-3 group-hover/link:-rotate-45 transition-transform" />
                     </a>
                   ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal width="100%" delay={200}>
            <form className="space-y-6 bg-dark-card p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl relative" onSubmit={(e) => e.preventDefault()}>
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-full filter blur-2xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label htmlFor="name" className="text-sm font-medium text-gray-400">Your Name</label>
                   <input 
                     type="text" 
                     id="name" 
                     className="w-full bg-[#1a1a19] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand/50 focus:ring-1 focus:ring-brand/50 transition-all placeholder:text-gray-600"
                     placeholder="John Doe"
                   />
                 </div>
                 <div className="space-y-2">
                   <label htmlFor="email" className="text-sm font-medium text-gray-400">Email Address</label>
                   <input 
                     type="email" 
                     id="email" 
                     className="w-full bg-[#1a1a19] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand/50 focus:ring-1 focus:ring-brand/50 transition-all placeholder:text-gray-600"
                     placeholder="john@company.com"
                   />
                 </div>
               </div>

               <div className="space-y-2">
                 <label htmlFor="subject" className="text-sm font-medium text-gray-400">Project Type</label>
                 <select id="subject" className="w-full bg-[#1a1a19] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand/50 focus:ring-1 focus:ring-brand/50 transition-all appearance-none cursor-pointer">
                   <option value="">Select an option...</option>
                   <option value="website">New Website Development</option>
                   <option value="app">Mobile App Development</option>
                   <option value="marketing">Digital Marketing / SEO</option>
                   <option value="software">Custom Software</option>
                   <option value="other">Other Inquiry</option>
                 </select>
               </div>

               <div className="space-y-2">
                 <label htmlFor="message" className="text-sm font-medium text-gray-400">Tell us about your project</label>
                 <textarea 
                   id="message" 
                   rows={6}
                   className="w-full bg-[#1a1a19] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand/50 focus:ring-1 focus:ring-brand/50 transition-all placeholder:text-gray-600 resize-none"
                   placeholder="Goals, timeline, budget, or specific challenges..."
                 ></textarea>
               </div>

               <PrimaryButton className="w-full py-4 text-lg group">
                 Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
               </PrimaryButton>

               <p className="text-center text-xs text-gray-500 mt-4">
                 By submitting this form, you agree to our privacy policy. Your information is safe with us.
               </p>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
};
