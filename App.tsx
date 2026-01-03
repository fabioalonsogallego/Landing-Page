
import React, { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { Benefits } from './components/Benefits';
import { ProductFeature } from './components/ProductFeature';
import { Testimonials } from './components/Testimonials';
import { CrossSelling } from './components/CrossSelling';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

const DEFAULT_HERO_IMAGE = "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80";
const DEFAULT_PRODUCT_IMAGE = "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80";

function App() {
  const [heroImage, setHeroImage] = useState<string>(DEFAULT_HERO_IMAGE);
  const [productImage, setProductImage] = useState<string>(DEFAULT_PRODUCT_IMAGE);

  useEffect(() => {
    // Cargar imágenes guardadas si existen
    const savedHero = localStorage.getItem('custom-hero-image');
    const savedProduct = localStorage.getItem('custom-product-image');
    if (savedHero) setHeroImage(savedHero);
    if (savedProduct) setProductImage(savedProduct);

    document.body.classList.add('opacity-0');
    setTimeout(() => {
      document.body.classList.remove('opacity-0');
      document.body.classList.add('transition-opacity', 'duration-1000', 'opacity-100');
    }, 100);
  }, []);

  const handleHeroChange = (newImage: string) => {
    setHeroImage(newImage);
    localStorage.setItem('custom-hero-image', newImage);
  };

  const handleProductChange = (newImage: string) => {
    setProductImage(newImage);
    localStorage.setItem('custom-product-image', newImage);
  };

  const resetImages = () => {
    setHeroImage(DEFAULT_HERO_IMAGE);
    setProductImage(DEFAULT_PRODUCT_IMAGE);
    localStorage.removeItem('custom-hero-image');
    localStorage.removeItem('custom-product-image');
  };

  return (
    <div className="min-h-screen">
      {/* Sticky Bar for Urgency */}
      <div className="bg-[#4A4A4A] text-white text-center py-2 text-xs md:text-sm font-bold uppercase tracking-[0.2em] sticky top-0 z-50">
        🔥 Últimas 15 copias con el 60% de descuento hoy 🔥
      </div>

      <main>
        <Hero imageUrl={heroImage} onImageChange={handleHeroChange} />
        <Benefits />
        <ProductFeature imageUrl={productImage} onImageChange={handleProductChange} />
        <Testimonials />
        <CrossSelling />
        <FAQ />
      </main>

      <Footer />

      {/* Admin controls / Floating Reset */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-4">
        <button 
          onClick={resetImages}
          className="bg-white/80 backdrop-blur text-[10px] text-gray-500 px-3 py-1 rounded-full border border-gray-200 hover:bg-white transition-colors"
          title="Restablecer imágenes originales"
        >
          Resetear Diseño
        </button>
        
        {/* Social proof floating bubble */}
        <div className="bg-white rounded-full py-2 px-4 shadow-2xl border border-gray-100 hidden md:flex items-center space-x-3 animate-bounce">
          <div className="w-8 h-8 rounded-full bg-[#D4A373] flex items-center justify-center text-white text-[10px] font-bold">
            LIVE
          </div>
          <p className="text-[10px] text-gray-600 font-bold">
            <span className="text-gray-900">Carla M.</span> acaba de comprar su recetario
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
