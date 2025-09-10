import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-charcoal text-white section-padding">
      <div className="container-max">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div className="space-y-4 col-span-2 md:col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-brand-green rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">🐦</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Bird's Swift Junk Removal</h3>
                <p className="text-gray-400">Best prices, hard-working dad, will go the extra mile.</p>
              </div>
            </div>
            <p className="text-gray-300 max-w-md">
              Your local, family-owned junk removal service for the entire Las Vegas Valley. We are fully insured and committed to providing fast, friendly, and reliable service.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => document.getElementById('services').scrollIntoView({behavior: 'smooth'})} className="text-gray-300 hover:text-brand-yellow transition-colors">Services</button></li>
              <li><button onClick={() => document.getElementById('pricing').scrollIntoView({behavior: 'smooth'})} className="text-gray-300 hover:text-brand-yellow transition-colors">Pricing</button></li>
              <li><button onClick={() => document.getElementById('about').scrollIntoView({behavior: 'smooth'})} className="text-gray-300 hover:text-brand-yellow transition-colors">About Us</button></li>
              <li><button onClick={() => document.getElementById('quote').scrollIntoView({behavior: 'smooth'})} className="text-gray-300 hover:text-brand-yellow transition-colors">Get a Quote</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-white">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-brand-yellow" />
                <a href="tel:+17025551234" className="text-gray-300 hover:text-brand-yellow transition-colors">(702) 555-1234</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-brand-yellow" />
                <a href="mailto:birdsoftware@gmail.com" className="text-gray-300 hover:text-brand-yellow transition-colors">birdsoftware@gmail.com</a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-brand-yellow mt-1" />
                <span className="text-gray-300">Serving the Las Vegas Valley & Surrounding Areas</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Bird's Swift Junk Removal. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
