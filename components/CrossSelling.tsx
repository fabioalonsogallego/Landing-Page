
import React from 'react';
import { LINKS } from '../constants';

const UpsellCard: React.FC<{
  title: string;
  subtitle: string;
  price: string;
  href: string;
  icon: string;
}> = ({ title, subtitle, price, href, icon }) => (
  <div className="bg-white border-2 border-dashed border-[#D4A373] p-8 rounded-3xl text-center flex flex-col items-center hover:shadow-2xl transition-shadow">
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-2 text-[#4A4A4A]">{title}</h3>
    <p className="text-sm italic text-gray-500 mb-6">{subtitle}</p>
    <p className="text-3xl font-extrabold text-[#D4A373] mb-6">{price}</p>
    <a 
      href={href} 
      className="bg-[#D4A373] text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-[#bc8a5f] transition-colors w-full"
    >
      Añadir a mi compra
    </a>
  </div>
);

export const CrossSelling: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-800">¡Potencia tu transformación! 🎁</h2>
        <p className="text-xl mb-12 text-gray-600">
          Por la compra de tu recetario hoy, llévate estos complementos exclusivos con el <span className="text-[#D4A373] font-bold">50% de descuento directo</span>:
        </p>
        
        <div className="grid md:grid-cols-2 gap-8">
          <UpsellCard 
            icon="🧠"
            title="El Método Invisible"
            subtitle="Desactiva la ansiedad por el azúcar de raíz y para siempre."
            price="Solo 5 USD"
            href={LINKS.crossSell1}
          />
          <UpsellCard 
            icon="🍓"
            title="Ritual de Fruta Consciente"
            subtitle="El arte milenario de sanar a través de los alimentos vivos."
            price="Solo 5 USD"
            href={LINKS.crossSell2}
          />
        </div>
      </div>
    </section>
  );
};
