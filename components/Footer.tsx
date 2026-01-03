
import React from 'react';
import { CTAButton } from './CTAButton';
import { LINKS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#4A4A4A] text-white py-24 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-6xl mb-8 leading-tight">¿Lista para vivir una vida dulce y saludable?</h2>
        <p className="text-xl md:text-2xl mb-12 text-gray-300 font-light italic">
          Únete a cientos de personas que ya disfrutan del postre sin inflamación, sin azúcar y con total plenitud.
        </p>
        
        <div className="mb-16">
          <CTAButton href={LINKS.mainCheckout} className="text-2xl py-8 px-16">
            SÍ, QUIERO MI ACCESO INSTANTÁNEO
          </CTAButton>
        </div>
        
        <div className="pt-12 border-t border-white/10 opacity-60">
          <p className="text-sm mb-4">
            © {new Date().getFullYear()} Vida Dulce - Recetario Premium. Todos los derechos reservados.
          </p>
          <div className="flex justify-center space-x-6 text-xs uppercase tracking-widest">
            <a href="#" className="hover:text-[#D4A373]">Términos</a>
            <a href="#" className="hover:text-[#D4A373]">Privacidad</a>
            <a href="#" className="hover:text-[#D4A373]">Contacto</a>
          </div>
          <p className="mt-8 text-[10px] text-gray-500 max-w-2xl mx-auto">
            Este sitio no es parte del sitio web de Facebook o Facebook Inc. Además, este sitio NO está respaldado por Facebook de ninguna manera. FACEBOOK es una marca registrada de FACEBOOK, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
};
