
import React from 'react';
import { BENEFITS } from '../constants';

export const Benefits: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl text-[#4A4A4A] mb-4">¿Por qué este recetario cambiará tu vida?</h2>
          <div className="w-24 h-1 bg-[#D4A373] mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-16">
          {BENEFITS.map((benefit, index) => (
            <div key={index} className="text-center group">
              <div className="text-6xl mb-6 transition-transform duration-300 group-hover:scale-110">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 tracking-tight">
                {benefit.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-lg">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
