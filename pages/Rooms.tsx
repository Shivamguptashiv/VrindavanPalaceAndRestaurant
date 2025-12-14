import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { SectionHeading, Button } from '../components/UIComponents';
import { Check, Users, Maximize, Wifi } from 'lucide-react';

export const Rooms: React.FC = () => {
  const { rooms } = useData();

  return (
    <div className="animate-fade-in pt-24 pb-20">
      <div className="bg-royal-900 text-white py-20 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Accommodation</h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Retreat into your private sanctuary. Each room is a masterpiece of design, comfort, and heritage.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-16">
          {rooms.map((room, index) => (
            <div key={room.id} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 bg-white border border-stone-200 shadow-sm hover:shadow-xl transition-shadow duration-300`}>
              <div className="md:w-1/2 relative overflow-hidden h-80 md:h-auto group">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="font-serif text-3xl font-bold text-royal-900">{room.name}</h2>
                </div>
                <p className="text-slate-600 leading-relaxed mb-6">{room.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center text-slate-700 text-sm">
                    <Users className="w-4 h-4 mr-2 text-gold-500" /> {room.capacity} Guests
                  </div>
                  <div className="flex items-center text-slate-700 text-sm">
                    <Maximize className="w-4 h-4 mr-2 text-gold-500" /> 450 Sq Ft
                  </div>
                  {room.amenities.slice(0, 4).map((amenity, i) => (
                     <div key={i} className="flex items-center text-slate-700 text-sm">
                       <Check className="w-4 h-4 mr-2 text-gold-500" /> {amenity}
                     </div>
                  ))}
                </div>

                <div className="flex items-end justify-between mt-auto">
                  <div>
                    <span className="text-sm text-slate-500 block mb-1">Starting from</span>
                    <span className="text-3xl font-serif font-bold text-gold-600">₹{room.price}</span>
                    <span className="text-sm text-slate-500"> / night</span>
                  </div>
                  <Link to={`/book?room=${room.id}`}>
                    <Button>Book Now</Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};