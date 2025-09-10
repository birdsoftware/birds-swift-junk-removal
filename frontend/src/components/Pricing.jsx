import React from 'react';
import { Button } from '@/components/ui/button';
import { Check, MessageSquare } from 'lucide-react';

const Pricing = () => {
  const scrollToQuote = () => {
    const element = document.getElementById('quote');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const pricingTiers = [
    {
      name: "Single Item",
      price: "$79+",
      description: "For single items like a mattress or appliance.",
      features: [
        "One large item",
        "Quick & easy",
        "Ideal for appliance swaps"
      ]
    },
    {
      name: "1/4 Truck Load",
      price: "$129+",
      description: "Perfect for small cleanouts or a few pieces of furniture.",
      features: [
        "Approx. 2 pickup beds",
        "Great for garage cleanouts",
        "Fast and efficient"
      ]
    },
    {
      name: "1/2 Truck Load",
      price: "$299+",
      description: "Our most popular option for bigger projects.",
      features: [
        "Approx. 4 pickup beds",
        "Best value for most jobs",
        "Handles bulky items"
      ]
    },
    {
      name: "Full Truck Load",
      price: "$499+",
      description: "For whole-house cleanouts or major debris.",
      features: [
        "Approx. 8 pickup beds",
        "Handles the biggest jobs",
        "All-inclusive pricing"
      ]
    }
  ];

  return (
    <section id="pricing" className="section-padding bg-brand-gray">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-6">Transparent, Volume-Based Pricing</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            You only pay for the space your junk takes up in our truck. No hidden fees, just honest, upfront pricing. Best prices in town, guaranteed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {pricingTiers.map((tier, index) => (
            <div key={index} className="service-card p-8 text-center">
              <h3 className="text-2xl font-bold text-brand-charcoal mb-4">{tier.name}</h3>
              <p className="text-4xl font-bold text-brand-green mb-4">{tier.price}</p>
              <p className="text-gray-600 mb-6 h-12">{tier.description}</p>
              <ul className="space-y-3 text-left mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center space-x-3">
                    <Check className="text-brand-green" size={20} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button onClick={scrollToQuote} className="w-full btn-primary">Get My Quote</Button>
            </div>
          ))}
        </div>

        <div className="text-center bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-brand-charcoal mb-6">Have a Special Item? Text Us a Photo!</h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            For special items like hot tubs, sheds, or unique demolition jobs, text us a photo for a fast, accurate quote. It's the easiest way to get started.
          </p>
          <Button onClick={scrollToQuote} className="btn-accent text-lg px-8 py-4 h-auto">
            <MessageSquare size={20} className="mr-3" />
            Text Photos for Instant Estimate
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
