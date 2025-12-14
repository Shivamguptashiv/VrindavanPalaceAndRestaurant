import React from 'react';
import { SectionHeading } from '../components/UIComponents';
import { Coffee, Map, Camera, Leaf, Sunrise } from 'lucide-react';

export const History: React.FC = () => {
  return (
    <div className="animate-fade-in pt-24 pb-20">
      <div className="bg-royal-900 text-white py-20 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Journey & Experience</h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Stories, sensations, and shared moments at Vrindavan.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <SectionHeading title="More Than A Destination" subtitle="Our Philosophy" center={false} />
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
              At Vrindavan Restaurant & Palace, we believe that a great journey is not only measured in destinations, but in stories, sensations, and shared moments.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg mb-8">
              That’s why we bring you a holistic experience that blends luxury stay with the vibrant spirit of Narora.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <Coffee className="w-6 h-6 text-gold-500 mr-4 mt-1" />
                <div>
                  <h4 className="font-bold text-royal-900 text-lg">Café Patio</h4>
                  <p className="text-slate-600">Perfect for sunrise tea or sunset coffee, offering a serene atmosphere to relax and unwind.</p>
                </div>
              </div>
              <div className="flex items-start">
                <Leaf className="w-6 h-6 text-gold-500 mr-4 mt-1" />
                <div>
                  <h4 className="font-bold text-royal-900 text-lg">Signature Flavors</h4>
                  <p className="text-slate-600">Dishes inspired by local flavors and riverside traditions, crafted to perfection.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="border-8 border-gold-100 p-2">
              <img src="https://picsum.photos/800/600?random=30" alt="Vrindavan Experience" className="w-full shadow-lg" />
            </div>
          </div>
        </div>

        <div className="bg-stone-100 p-12 mb-24 rounded-sm">
          <SectionHeading title="Explore Narora" subtitle="Guided Visits & Recommendations" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded shadow-sm text-center hover:-translate-y-1 transition-transform duration-300">
              <Sunrise className="w-10 h-10 text-gold-500 mx-auto mb-4" />
              <h3 className="font-serif font-bold text-lg mb-2">Ghat Views</h3>
              <p className="text-slate-600 text-sm">Experience the serenity of Narora Ghat sunrise & sunset spots.</p>
            </div>
            <div className="bg-white p-6 rounded shadow-sm text-center hover:-translate-y-1 transition-transform duration-300">
              <Camera className="w-10 h-10 text-gold-500 mx-auto mb-4" />
              <h3 className="font-serif font-bold text-lg mb-2">Scenic Barrage</h3>
              <p className="text-slate-600 text-sm">Capture photogenic scenes at the majestic Narora Barrage.</p>
            </div>
            <div className="bg-white p-6 rounded shadow-sm text-center hover:-translate-y-1 transition-transform duration-300">
              <Map className="w-10 h-10 text-gold-500 mx-auto mb-4" />
              <h3 className="font-serif font-bold text-lg mb-2">Belon-wali Mata</h3>
              <p className="text-slate-600 text-sm">Visit the spiritual and famous Belon-wali Mata Mandir.</p>
            </div>
             <div className="bg-white p-6 rounded shadow-sm text-center hover:-translate-y-1 transition-transform duration-300">
              <Leaf className="w-10 h-10 text-gold-500 mx-auto mb-4" />
              <h3 className="font-serif font-bold text-lg mb-2">Riverside Trails</h3>
              <p className="text-slate-600 text-sm">Explore Narwar Ghat & curated riverside nature trails.</p>
            </div>
          </div>
          
          <div className="mt-12 text-center max-w-3xl mx-auto">
             <div className="h-px w-24 bg-gold-400 mx-auto mb-6"></div>
             <p className="text-lg text-slate-700 italic font-serif">
               "Curated heritage walks and cultural tours that begin at the palace and flow with the rhythms of Narora’s natural beauty."
             </p>
             <div className="h-px w-24 bg-gold-400 mx-auto mt-6"></div>
          </div>
        </div>
        
        <div className="text-center bg-gold-50 p-8 md:p-12 rounded border border-gold-200 shadow-sm">
          <h3 className="font-serif text-2xl font-bold text-royal-900 mb-4">An Unforgettable Experience</h3>
          <p className="text-slate-700 text-lg leading-relaxed max-w-4xl mx-auto">
            Whether you are here for fine dining, a luxury room stay, or a serene getaway by the river, Vrindavan Restaurant & Palace is your gateway to an unforgettable experience — where every meal is enriched by the spirit of the Ganges and every visit writes its own story.
          </p>
        </div>
      </div>
    </div>
  );
};