import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container-max">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-brand-green rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">🐦</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-brand-charcoal">Bird's Swift</h1>
              <p className="text-sm text-gray-600">Junk Removal</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-gray-700 hover:text-brand-green transition-colors font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-gray-700 hover:text-brand-green transition-colors font-medium"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="text-gray-700 hover:text-brand-green transition-colors font-medium"
            >
              Pricing
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-brand-green transition-colors font-medium"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-brand-green transition-colors font-medium"
            >
              Contact
            </button>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <a 
              href="tel:+17025551234" 
              className="flex items-center space-x-2 text-brand-green hover:text-brand-green/80 transition-colors font-medium"
            >
              <Phone size={18} />
              <span>(702) 555-1234</span>
            </a>
            <Button 
              onClick={() => scrollToSection('quote')}
              className="btn-accent"
            >
              Get Fast Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMenu}
            className="md:hidden p-2 text-gray-700 hover:text-brand-green transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-left text-gray-700 hover:text-brand-green transition-colors font-medium py-2"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-left text-gray-700 hover:text-brand-green transition-colors font-medium py-2"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('pricing')}
                className="text-left text-gray-700 hover:text-brand-green transition-colors font-medium py-2"
              >
                Pricing
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-left text-gray-700 hover:text-brand-green transition-colors font-medium py-2"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-left text-gray-700 hover:text-brand-green transition-colors font-medium py-2"
              >
                Contact
              </button>
              <div className="pt-4 border-t border-gray-200">
                <a 
                  href="tel:+17025551234" 
                  className="flex items-center space-x-2 text-brand-green font-medium py-2"
                >
                  <Phone size={18} />
                  <span>(702) 555-1234</span>
                </a>
                <Button 
                  onClick={() => scrollToSection('quote')}
                  className="btn-accent w-full mt-3"
                >
                  Get Fast Quote
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
