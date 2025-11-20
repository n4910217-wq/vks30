import React from 'react';
import { ABOUT_TEXTS } from '../constants';
import { ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-vks-beige/20 border-y border-vks-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-vks-dark mb-8 uppercase tracking-wider">О компании</h2>
            <div className="space-y-4">
              {ABOUT_TEXTS.map((text, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <ShieldCheck className="w-5 h-5 text-vks-brown" />
                  </div>
                  <p className="ml-4 text-lg text-vks-dark/90 leading-relaxed font-medium">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:block h-full min-h-[300px] bg-vks-beige/30 rounded-sm p-8 relative overflow-hidden">
            {/* Decorative abstract composition */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-vks-brown/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-vks-brown/10 rounded-full -ml-12 -mb-12"></div>
            <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
               <span className="text-6xl font-bold text-vks-brown/20">25+</span>
               <span className="text-xl text-vks-dark font-medium mt-2">Лет безупречной работы</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};