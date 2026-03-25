import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { Home } from './components/Home';
import { Footer } from './components/ContentSections';
import { PrimaryButton } from './components/ui/PrimaryButton';
import { HamburgerMenuOverlay } from './components/ui/HamburgerMenuOverlay';
import { Contact } from './components/Contact';
import { PrivacyPolicy, TermsOfService } from './components/Legal';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Handle scroll to top on route change (standard SPA behavior)
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper to handle navigation to sections (home or hash)
  const handleNav = (target: string) => {
    if (target === 'home') {
      navigate('/');
      window.scrollTo(0, 0);
      return;
    }
    
    // Check if target is a route path
    if (target.startsWith('/')) {
        navigate(target);
        return;
    }

    // It's a section on Home. Navigate to root with hash.
    navigate({ pathname: '/', hash: target });
  };

  const mobileMenuItems = [
    { 
      label: 'Home', 
      onClick: () => handleNav('home') 
    },
    { 
      label: 'Services', 
      onClick: () => handleNav('services') 
    },
    { 
      label: 'Our Work', 
      onClick: () => handleNav('case-studies') 
    },
    { 
      label: 'Contact', 
      onClick: () => handleNav('/contact') 
    },
    { 
      label: 'Pricing', 
      onClick: () => handleNav('pricing') 
    },
    { 
      label: 'FAQ', 
      onClick: () => handleNav('faq') 
    }
  ];

  return (
    <div className="bg-dark text-white min-h-screen selection:bg-brand selection:text-white flex flex-col">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-dark/90 backdrop-blur-md py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center relative">
          <Link 
            to="/"
            onClick={() => window.scrollTo(0,0)}
            className="flex items-center gap-2 cursor-pointer relative z-10 group"
          >
            <img 
              src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1774469446/Slydodev_zhrfxf.png" 
              alt="BrandIQDev Logo" 
              className="h-8 w-auto md:h-10 transition-all duration-300 group-hover:scale-105"
              style={{ 
                filter: 'invert(48%) sepia(87%) saturate(2852%) hue-rotate(341deg) brightness(98%) contrast(93%) drop-shadow(0 0 12px rgba(242, 87, 43, 0.6)) drop-shadow(0 4px 6px rgba(0, 0, 0, 0.5))' 
              }}
            />
            <span className="text-xl md:text-2xl font-serif font-bold tracking-tighter hover:text-brand transition-colors">
              BrandIQDev
            </span>
          </Link>

          {/* Centered Navigation Links - Desktop Only */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <button onClick={() => handleNav('services')} className="text-white hover:underline decoration-brand decoration-2 underline-offset-8 transition-all cursor-pointer bg-transparent border-none">Services</button>
            <button onClick={() => handleNav('case-studies')} className="text-white hover:underline decoration-brand decoration-2 underline-offset-8 transition-all cursor-pointer bg-transparent border-none">Work</button>
            <button onClick={() => handleNav('process')} className="text-white hover:underline decoration-brand decoration-2 underline-offset-8 transition-all cursor-pointer bg-transparent border-none">Process</button>
            <Link to="/contact" className={`hover:underline decoration-brand decoration-2 underline-offset-8 transition-all cursor-pointer ${location.pathname === '/contact' ? 'text-brand' : 'text-white'}`}>Contact</Link>
            <button onClick={() => handleNav('pricing')} className="text-white hover:underline decoration-brand decoration-2 underline-offset-8 transition-all cursor-pointer bg-transparent border-none">Pricing</button>
            <button onClick={() => handleNav('faq')} className="text-white hover:underline decoration-brand decoration-2 underline-offset-8 transition-all cursor-pointer bg-transparent border-none">FAQ</button>
          </div>

          {/* Right Action Button - Desktop Only */}
          <div className="hidden md:block relative z-10">
            <PrimaryButton 
              onClick={() => handleNav('/contact')}
              className="px-5 py-2.5 text-sm"
            >
              Book Call Now
            </PrimaryButton>
          </div>
        </div>
      </nav>

      {/* Mobile Hamburger Menu */}
      <div className="md:hidden">
        <HamburgerMenuOverlay 
          items={mobileMenuItems}
          buttonColor="#f2572b"
          overlayBackground="#f2572b"
          textColor="#ffffff"
          buttonTop="34px" 
          buttonLeft="calc(100% - 34px)"
          buttonSize="md"
          fontFamily="'Playfair Display', serif"
          menuAlignment="center"
          enableBlur={true}
        />
      </div>

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;