import React from 'react';
import { Button } from '@/components/ui/button';
import { Phone, MessageSquare, Star, Shield, Clock, Truck } from 'lucide-react';

const Hero = () => {
  const scrollToQuote = () => {
    const element = document.getElementById('quote');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-gradient section-padding min-h-[80vh] flex items-center">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Las Vegas Valley's
                <span className="text-brand-yellow block">
                  Trusted Junk Removal
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-green-100 font-medium">
                Best prices, hard-working dad, will go the extra mile.
              </p>
              <p className="text-lg text-green-200 max-w-lg">
                From hot tub demolition to whole-house cleanouts, we handle any pile of junk. 
                Same-day service available throughout the Las Vegas Valley.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToQuote}
                className="btn-accent text-lg px-8 py-4 h-auto"
              >
                Get a Fast Quote
              </Button>
              <a 
                href="tel:+17025551234"
                className="flex items-center justify-center space-x-3 bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 border border-white/20 hover:border-white/40"
              >
                <Phone size={20} />
                <span>Call Now: (702) 555-1234</span>
              </a>
            </div>

            {/* Service Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              <div className="flex items-center space-x-2 text-green-100">
                <Star className="text-brand-yellow" size={20} />
                <span className="text-sm font-medium">Best Prices</span>
              </div>
              <div className="flex items-center space-x-2 text-green-100">
                <Shield className="text-brand-yellow" size={20} />
                <span className="text-sm font-medium">Insured</span>
              </div>
              <div className="flex items-center space-x-2 text-green-100">
                <Clock className="text-brand-yellow" size={20} />
                <span className="text-sm font-medium">Same Day</span>
              </div>
              <div className="flex items-center space-x-2 text-green-100">
                <Truck className="text-brand-yellow" size={20} />
                <span className="text-sm font-medium">We Load & Haul</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white">Quick Estimate</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-white">
                    <span>Hot Tub Removal</span>
                    <span className="font-semibold">$299-$499</span>
                  </div>
                  <div className="flex justify-between items-center text-white">
                    <span>Furniture Removal</span>
                    <span className="font-semibold">$89-$299</span>
                  </div>
                  <div className="flex justify-between items-center text-white">
                    <span>Appliance Pickup</span>
                    <span className="font-semibold">$79-$199</span>
                  </div>
                  <div className="flex justify-between items-center text-white">
                    <span>Full Truck Load</span>
                    <span className="font-semibold">$399-$699</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/20">
                  <p className="text-green-100 text-sm mb-4">
                    Text us photos for an instant estimate!
                  </p>
                  <Button 
                    onClick={scrollToQuote}
                    className="w-full bg-brand-yellow hover:bg-brand-yellow/90 text-brand-charcoal font-semibold py-3"
                  >
                    <MessageSquare size={18} className="mr-2" />
                    Text Photos for Quote
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Floating elements for visual interest */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-brand-yellow/20 rounded-full animate-float"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/10 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
