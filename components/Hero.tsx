
import React from 'react';
import { CTAButton } from './CTAButton';
import { LINKS } from '../constants';
import { ImageUploader } from './ImageUploader';

interface HeroProps {
  imageUrl: string;
  onImageChange: (url: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ imageUrl, onImageChange }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-4 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0 group">
        <img 
          src={imageUrl} 
          alt="Healthy Cake Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#F9F7F2]/90"></div>
        <ImageUploader onImageUpload={onImageChange} className="rounded-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto py-20">
        <span className="uppercase tracking-[0.3em] text-sm mb-6 block text-gray-500 font-semibold animate-fade-in">
          Postres Premium que cuidan de ti
        </span>
        <h1 className="text-5xl md:text-8xl mb-8 text-[#4A4A4A] leading-tight">
          Vuelve a disfrutar del dulce <br /> 
          <span className="text-[#D4A373] italic">sin una gota de culpa</span>
        </h1>
        <p className="text-xl md:text-3xl mb-12 text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
          Descubre el <strong className="text-gray-800">Recetario de 30 Tortas Saludables</strong> que están transformando meriendas en momentos de bienestar real.
        </p>
        
        <div className="flex flex-col items-center space-y-6">
          <CTAButton href={LINKS.mainCheckout}>
            ¡QUIERO COMER DULCE SIN CULPA!
          </CTAButton>
          <div className="flex flex-col items-center">
            <p className="text-sm text-[#D4A373] font-bold uppercase tracking-widest">
              Oferta exclusiva hoy: 60% de descuento
            </p>
            <p className="text-xs text-gray-400 mt-1 italic">Solo 10 USD - Acceso de por vida</p>
          </div>
        </div>
      </div>
    </section>
  );
};
