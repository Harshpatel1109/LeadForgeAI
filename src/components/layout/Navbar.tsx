import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-40 transition-all duration-300
      ${isScrolled 
        ? 'py-3.5 bg-brand-dark/75 backdrop-blur-md border-b border-white/5 shadow-md' 
        : 'py-5 bg-transparent'
      }
    `}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-1.5 rounded-lg bg-gradient-to-r from-brand-indigo to-brand-purple text-white shadow-neon-indigo group-hover:scale-105 transition-transform duration-200">
            <Zap className="h-5 w-5" />
          </div>
          <span className="text-xl font-extrabold text-white tracking-wider">
            LeadForge <span className="text-brand-indigo">AI</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-brand-textSecondary">
          <button 
            onClick={() => scrollToSection('features')} 
            className="hover:text-white transition-colors cursor-pointer"
          >
            Features
          </button>
          <button 
            onClick={() => scrollToSection('how-it-works')} 
            className="hover:text-white transition-colors cursor-pointer"
          >
            How It Works
          </button>
          <button 
            onClick={() => scrollToSection('pricing')} 
            className="hover:text-white transition-colors cursor-pointer"
          >
            Pricing
          </button>
        </div>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => navigate('/login')}
          >
            Sign In
          </Button>
          <Button 
            variant="glow" 
            size="sm" 
            onClick={() => navigate('/register')}
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-brand-textSecondary hover:text-white p-1 rounded-lg hover:bg-white/5 cursor-pointer"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-brand-darker/95 backdrop-blur-lg border-b border-white/10 p-6 flex flex-col gap-5 shadow-2xl">
          <button 
            onClick={() => scrollToSection('features')} 
            className="text-left text-sm font-bold text-brand-textSecondary hover:text-white py-1.5"
          >
            Features
          </button>
          <button 
            onClick={() => scrollToSection('how-it-works')} 
            className="text-left text-sm font-bold text-brand-textSecondary hover:text-white py-1.5"
          >
            How It Works
          </button>
          <button 
            onClick={() => scrollToSection('pricing')} 
            className="text-left text-sm font-bold text-brand-textSecondary hover:text-white py-1.5"
          >
            Pricing
          </button>
          
          <div className="w-full h-px bg-white/5 my-1" />
          
          <div className="flex flex-col gap-3">
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => { setIsMobileMenuOpen(false); navigate('/login'); }}
            >
              Sign In
            </Button>
            <Button 
              variant="glow" 
              className="w-full" 
              onClick={() => { setIsMobileMenuOpen(false); navigate('/register'); }}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
