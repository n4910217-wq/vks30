import React from 'react';
import { SERVICES, ADVANTAGES } from '../constants';
import { CheckCircle2 } from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-vks-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-vks-dark mb-12 text-center uppercase tracking-wider">Услуги</h2>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SERVICES.map((service, index) => (
            <div 
              key={index}
              className="bg-vks-beige/30 p-8 rounded-sm border border-vks-beige/50 hover:border-vks-brown/30 transition-all duration-300 hover:-translate-y-1 hover:bg-vks-beige/40"
            >
              <h3 className="text-xl font-bold text-vks-dark mb-3">{service.title}</h3>
              <p className="text-vks-dark/80 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Advantages */}
        <div className="border-t border-vks-dark/10 pt-12">
          <div className="flex flex-wrap justify-center gap-4 md:gap-12">
            {ADVANTAGES.map((advantage, index) => (
              <div key={index} className="flex items-center bg-white/50 px-4 py-2 rounded-full shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-vks-brown mr-2" />
                <span className="text-sm md:text-base font-semibold text-vks-dark">{advantage}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};