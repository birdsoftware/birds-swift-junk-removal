import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Waves, 
  Sofa, 
  Refrigerator, 
  TreePine, 
  Home, 
  HardHat,
  ArrowRight,
  Clock,
  DollarSign,
  Recycle
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Waves,
      title: "Hot Tub Demolition & Removal",
      description: "Complete hot tub demolition and haul-away service. We handle the heavy lifting, cutting, and disposal.",
      features: ["Full demolition", "Eco-friendly disposal", "Same-day service", "Cleanup included"],
      price: "$299-$499",
      popular: true
    },
    {
      icon: Sofa,
      title: "Furniture Removal",
      description: "Old furniture taking up space? We'll remove couches, beds, tables, and any unwanted furniture.",
      features: ["Any furniture type", "Donation when possible", "No heavy lifting for you", "Quick pickup"],
      price: "$89-$299",
      popular: false
    },
    {
      icon: Refrigerator,
      title: "Appliance & Fridge Removal",
      description: "Safe removal and eco-friendly disposal of refrigerators, washers, dryers, and all appliances.",
      features: ["Refrigerant recovery", "EPA compliant", "All appliance types", "Recycling included"],
      price: "$79-$199",
      popular: false
    },
    {
      icon: TreePine,
      title: "Tree & Yard Debris",
      description: "Storm cleanup, tree removal debris, branches, leaves, and all yard waste removal.",
      features: ["Storm cleanup", "Branch removal", "Leaf collection", "Composting disposal"],
      price: "$129-$399",
      popular: false
    },
    {
      icon: Home,
      title: "Whole-House Cleanouts",
      description: "Complete property cleanouts for foreclosures, estate sales, or major decluttering projects.",
      features: ["Full property service", "Donation sorting", "Multiple trips included", "Deep cleaning prep"],
      price: "$499-$1,299",
      popular: false
    },
    {
      icon: HardHat,
      title: "Construction Debris",
      description: "Construction waste, renovation debris, drywall, flooring, and any construction materials.",
      features: ["All construction waste", "Dumpster alternative", "Contractor friendly", "Flexible scheduling"],
      price: "$199-$699",
      popular: false
    }
  ];

  const scrollToQuote = () => {
    const element = document.getElementById('quote');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="section-padding bg-brand-gray">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From hot tubs to whole houses, we handle any pile of junk. 
            Professional, insured, and committed to going the extra mile for every customer.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className={`service-card relative ${service.popular ? 'ring-2 ring-brand-yellow' : ''}`}>
                {service.popular && (
                  <div className="absolute -top-3 left-6 bg-brand-yellow text-brand-charcoal px-3 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center">
                    <IconComponent className="text-brand-green" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-charcoal">{service.title}</h3>
                    <p className="text-brand-green font-semibold">{service.price}</p>
                  </div>
                </div>

                <p className="text-gray-600 mb-6">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-700">
                      <div className="w-2 h-2 bg-brand-green rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  onClick={scrollToQuote}
                  className="w-full btn-primary group"
                >
                  Get Quote
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            );
          })}
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-brand-charcoal text-center mb-12">
            Why Choose Bird's Swift Junk Removal?
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="text-brand-green" size={32} />
              </div>
              <h4 className="text-xl font-bold text-brand-charcoal mb-2">Best Prices</h4>
              <p className="text-gray-600">Competitive rates with transparent pricing. No hidden fees, ever.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-brand-green" size={32} />
              </div>
              <h4 className="text-xl font-bold text-brand-charcoal mb-2">Same/Next Day</h4>
              <p className="text-gray-600">Fast response times. Most jobs completed same or next day.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Recycle className="text-brand-green" size={32} />
              </div>
              <h4 className="text-xl font-bold text-brand-charcoal mb-2">Eco-Friendly</h4>
              <p className="text-gray-600">We donate and recycle whenever possible. Responsible disposal.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="text-brand-green" size={32} />
              </div>
              <h4 className="text-xl font-bold text-brand-charcoal mb-2">Dad-Owned</h4>
              <p className="text-gray-600">Hard-working family business that goes the extra mile.</p>
            </div>
          </div>
        </div>

        {/* Service Area */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-brand-charcoal mb-6">
            Serving the Entire Las Vegas Valley
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-gray-600">
            <div>Las Vegas</div>
            <div>Henderson</div>
            <div>North Las Vegas</div>
            <div>Boulder City</div>
            <div>Summerlin</div>
            <div>Green Valley</div>
            <div>Paradise</div>
            <div>Spring Valley</div>
            <div>Enterprise</div>
            <div>Whitney</div>
            <div>Sunrise Manor</div>
            <div>& Surrounding Areas</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
