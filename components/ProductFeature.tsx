
import React from 'react';
import { CTAButton } from './CTAButton';
import { LINKS } from '../constants';
import { ImageUploader } from './ImageUploader';

interface ProductFeatureProps {
  imageUrl: string;
  onImageChange: (url: string) => void;
}

export const ProductFeature: React.FC<ProductFeatureProps> = ({ imageUrl, onImageChange }) => {
  return (
    <section className="py-24 bg-[#F9F7F2]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute -inset-4 bg-[#D4A373]/10 rounded-2xl transform -rotate-3"></div>
            <img 
              src={imageUrl} 
              alt="Recetario de Tortas" 
              className="relative w-full rounded-2xl shadow-2xl transform rotate-2 transition-transform duration-500 group-hover:rotate-0"
            />
            <ImageUploader onImageUpload={onImageChange} className="rounded-2xl" />
            
            {/* Badge overlay */}
            <div className="absolute -bottom-6 -right-6 bg-[#D4A373] text-white p-6 rounded-full shadow-xl text-center hidden md:block z-10">
              <span className="block text-2xl font-bold line-through opacity-70">25 USD</span>
              <span className="block text-4xl font-extrabold">10 USD</span>
              <span className="text-xs uppercase tracking-tighter">Solo hoy</span>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight">Tu aliado definitivo en la cocina saludable</h2>
            <p className="text-xl mb-8 text-gray-600 leading-relaxed">
              Este no es solo un libro de cocina, es tu pasaporte a una vida donde el placer y la salud caminan de la mano. Hemos destilado meses de pruebas en recetas infalibles.
            </p>
            
            <ul className="space-y-4 mb-12">
              {[
                "30 recetas exclusivas paso a paso.",
                "Ingredientes simples disponibles en cualquier súper.",
                "Tips profesionales para horneado perfecto.",
                "Tablas nutricionales por cada porción.",
                "Acceso inmediato en PDF (Celular, Tablet o PC)."
              ].map((item, i) => (
                <li key={i} className="flex items-center text-lg text-gray-700">
                  <span className="text-[#D4A373] mr-4 text-xl">✔</span>
                  {item}
                </li>
              ))}
            </ul>
            
            <CTAButton href={LINKS.mainCheckout} className="w-full md:w-auto">
              DESCARGAR MI RECETARIO AHORA
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
};
