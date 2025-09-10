import React from 'react';
import { Shield, Users, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image */}
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1574610758891-5b809b6e6e2e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Brian 'Bird' Bird, owner of Bird's Swift Junk Removal" 
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
            <div className="absolute -bottom-8 -right-8 bg-brand-green text-white p-6 rounded-xl shadow-lg w-64">
              <p className="font-bold text-lg mb-2">Brian "Bird" Bird</p>
              <p className="text-sm text-green-200">Owner & Operator</p>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal">A Hard-Working Dad Who Goes the Extra Mile</h2>
            
            <p className="text-xl text-gray-600">
              Bird's Swift Junk Removal isn't just a business—it's a family-owned operation built on hard work, integrity, and a commitment to our Las Vegas community. I'm Brian "Bird" Bird, a local dad who believes in providing honest, reliable service at a fair price.
            </p>
            
            <p className="text-gray-700">
              I started this business because I saw a need for a junk removal service that treats customers like neighbors. That means showing up on time, giving transparent quotes, and making sure the job is done right, every time. When you hire us, you're not just getting a truck and a team; you're getting a partner who respects your home and your time.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="text-brand-green" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-brand-charcoal">Licensed & Insured</h4>
                  <p className="text-sm text-gray-600">Your property is protected. We operate with full liability insurance for your peace of mind.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="text-brand-green" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-brand-charcoal">Community-Minded</h4>
                  <p className="text-sm text-gray-600">We live here too. We partner with local charities to donate usable items whenever possible.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="text-brand-green" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-brand-charcoal">Customer First</h4>
                  <p className="text-sm text-gray-600">We're not happy unless you are. Our goal is to make your junk removal experience hassle-free.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
