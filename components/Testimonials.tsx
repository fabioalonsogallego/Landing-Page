
import React from 'react';
import { TESTIMONIALS } from '../constants';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl text-center mb-16 text-gray-800">Lo que dicen nuestras chefs en casa</h2>
        
        <div className="grid md:grid-cols-2 gap-10">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-[#F9F7F2] p-10 rounded-3xl relative">
              <span className="absolute top-4 left-4 text-6xl text-[#D4A373] opacity-20 font-serif">“</span>
              <p className="text-xl italic text-gray-600 mb-8 relative z-10">
                {t.text}
              </p>
              <div className="border-t border-gray-200 pt-6">
                <span className="block font-bold text-gray-800">{t.author}</span>
                <span className="text-sm text-[#D4A373] uppercase tracking-widest">{t.location}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <p className="text-gray-400 italic font-light">+500 personas ya están horneando con nosotros este mes</p>
        </div>
      </div>
    </section>
  );
};
