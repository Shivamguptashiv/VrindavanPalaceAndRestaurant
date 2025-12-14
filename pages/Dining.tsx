import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { SectionHeading, Button } from '../components/UIComponents';
import { Clock, Phone, UtensilsCrossed, ChevronDown, ChevronUp } from 'lucide-react';

export const Dining: React.FC = () => {
  const { restaurants, menu, settings } = useData();
  const [activeCategory, setActiveCategory] = useState<string | null>('beverages');

  const toggleCategory = (id: string) => {
    setActiveCategory(activeCategory === id ? null : id);
  };

  return (
    <div className="animate-fade-in pt-24 pb-20">
      <div className="bg-royal-900 text-white py-20 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Vrindavan Palace & Restro</h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            A culinary journey featuring North Indian, Chinese, Continental & South Indian delights in Narora.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Restaurant Info */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative">
             <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold-500"></div>
             <img 
               src={restaurants[0].image} 
               alt={restaurants[0].name} 
               className="w-full h-80 object-cover shadow-2xl rounded-sm"
             />
             <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-gold-500"></div>
          </div>
          <div>
            <SectionHeading title="Dine In Style" subtitle="Ambiance" center={false} />
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Whether it's a birthday celebration, an anniversary, or a casual dinner with family, Vrindavan Restro offers the perfect setting. Enjoy our modern interiors, themed decorations, and warm hospitality.
            </p>
            <div className="flex flex-col space-y-4 mb-8">
              <div className="flex items-center text-slate-700">
                <Clock className="w-5 h-5 mr-3 text-gold-500" />
                <span className="font-medium">Open Daily: {restaurants[0].hours}</span>
              </div>
              <div className="flex items-center text-slate-700">
                <UtensilsCrossed className="w-5 h-5 mr-3 text-gold-500" />
                <span className="font-medium">Cuisine: {restaurants[0].cuisine}</span>
              </div>
              <div className="flex items-center text-slate-700">
                <Phone className="w-5 h-5 mr-3 text-gold-500" />
                <span className="font-medium">Order / Book: {settings.contactPhone}</span>
              </div>
            </div>
            <a href="#menu">
              <Button>View Full Menu</Button>
            </a>
          </div>
        </div>

        {/* Digital Menu Section */}
        <div id="menu" className="scroll-mt-24">
          <SectionHeading title="Our Menu" subtitle="Delicious Offerings" />
          
          <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden border border-stone-100">
            {menu.map((category) => (
              <div key={category.id} className="border-b border-stone-100 last:border-0">
                <button 
                  onClick={() => toggleCategory(category.id)}
                  className={`w-full flex justify-between items-center p-6 text-left transition-colors ${activeCategory === category.id ? 'bg-gold-50' : 'hover:bg-stone-50'}`}
                >
                  <span className={`font-serif text-xl font-bold ${activeCategory === category.id ? 'text-gold-600' : 'text-royal-900'}`}>
                    {category.title}
                  </span>
                  {activeCategory === category.id ? <ChevronUp className="text-gold-500" /> : <ChevronDown className="text-slate-400" />}
                </button>
                
                {activeCategory === category.id && (
                  <div className="p-6 bg-white animate-fade-in">
                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                      {category.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-baseline border-b border-dashed border-stone-200 pb-2 last:border-0">
                          <div>
                            <span className="font-medium text-slate-800">{item.name}</span>
                            {item.description && <p className="text-xs text-slate-500 mt-1">{item.description}</p>}
                          </div>
                          <span className="font-bold text-gold-600 ml-4">₹{item.price}/-</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-500 italic mb-4">* Prices are subject to change. Government taxes extra as applicable.</p>
            <Button size="lg" onClick={() => window.location.href=`tel:${settings.contactPhone}`}>
              <Phone className="w-4 h-4 mr-2" /> Order Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};