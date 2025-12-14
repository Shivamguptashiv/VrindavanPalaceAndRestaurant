import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { SectionHeading, Button } from '../components/UIComponents';
import { ArrowRight, Star, MapPin } from 'lucide-react';

export const Home: React.FC = () => {
  const { rooms, posts, settings } = useData();

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/1920/1080?random=10" 
            alt="Vrindavan Palace" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <span className="block text-gold-400 font-bold tracking-[0.2em] uppercase mb-4 animate-slide-up">
            Welcome to
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight animate-slide-up animation-delay-200">
            {settings.welcomeMessage}
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto animate-slide-up animation-delay-400">
            A perfect blend of modern luxury and royal hospitality in Narora.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center animate-slide-up animation-delay-600">
            <Link to="/book">
              <Button size="lg">Check Availability</Button>
            </Link>
            <Link to="/dining">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-slate-900">
                View Menu
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Quick Booking Bar */}
        <div className="absolute bottom-0 left-0 w-full bg-royal-900/95 py-6 px-4 hidden md:block border-t-4 border-gold-500">
          <div className="container mx-auto flex justify-between items-center text-white">
            <div className="flex gap-8">
               <div>
                 <span className="block text-xs text-gold-400 uppercase tracking-wider mb-1">Check In</span>
                 <span className="font-serif text-lg">Select Date</span>
               </div>
               <div>
                 <span className="block text-xs text-gold-400 uppercase tracking-wider mb-1">Check Out</span>
                 <span className="font-serif text-lg">Select Date</span>
               </div>
               <div>
                 <span className="block text-xs text-gold-400 uppercase tracking-wider mb-1">Guests</span>
                 <span className="font-serif text-lg">2 Adults, 1 Room</span>
               </div>
            </div>
            <Link to="/book" className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-3 font-bold uppercase tracking-wide">
              Book Now
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 relative">
               <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold-500 z-0"></div>
               <img src="https://picsum.photos/600/700?random=11" alt="Hotel Interior" className="relative z-10 shadow-2xl w-full h-auto rounded-sm" />
               <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-gold-500 z-0"></div>
            </div>
            <div className="order-1 md:order-2">
              <SectionHeading title="Experience Comfort" subtitle="About Us" center={false} />
              <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                Located in the serene town of Narora, Vrindavan Palace & Restro offers a luxurious escape with top-tier amenities. Whether you are visiting for business, a family vacation, or a special celebration, we ensure a memorable stay.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                Our hotel features elegantly designed rooms with modern interiors, spacious event halls, and a fine-dining restaurant serving the best culinary delights in the region.
              </p>
              <Link to="/history">
                <Button variant="outline" className="text-royal-900 border-royal-900 hover:bg-royal-900 hover:text-white">
                  Discover More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Accommodations" subtitle="Stay in Luxury" />
          
          <div className="grid md:grid-cols-3 gap-8">
            {rooms.slice(0, 3).map((room) => (
              <div key={room.id} className="group bg-white shadow-lg border border-stone-100 hover:shadow-2xl transition-all duration-300">
                <div className="relative overflow-hidden h-64">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-gold-400 text-sm font-bold uppercase tracking-wider mb-1">From ₹{room.price} / Night</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-royal-900 mb-3">{room.name}</h3>
                  <p className="text-slate-600 mb-6 line-clamp-2">{room.description}</p>
                  <Link to="/rooms" className="inline-flex items-center text-gold-600 font-bold uppercase text-sm hover:text-gold-700 tracking-wide">
                    View Details <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/rooms">
              <Button size="lg">View All Rooms & Suites</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Dining Preview */}
      <section className="py-20 bg-royal-900 text-white relative">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <SectionHeading title="Culinary Excellence" subtitle="Restro & Cafe" light />
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div>
               <h3 className="font-serif text-3xl font-bold mb-4 text-gold-400">Vrindavan Restro</h3>
               <p className="text-slate-300 text-lg leading-relaxed mb-8">
                 Experience the diverse flavors of India and beyond. From spicy Chinese starters to rich Indian gravies and continental treats. We are the perfect spot for birthday parties and family gatherings.
               </p>
               <ul className="space-y-3 mb-8 text-slate-300">
                 <li className="flex items-center"><Star className="w-4 h-4 text-gold-500 mr-2" /> Special Pizza & Burgers</li>
                 <li className="flex items-center"><Star className="w-4 h-4 text-gold-500 mr-2" /> Authentic North Indian Thali</li>
                 <li className="flex items-center"><Star className="w-4 h-4 text-gold-500 mr-2" /> Party Hall Available</li>
               </ul>
               <Link to="/dining">
                 <Button variant="primary">Explore Menu</Button>
               </Link>
             </div>
             <div className="relative">
               <div className="grid grid-cols-2 gap-4">
                 <img src="https://picsum.photos/400/500?random=20" className="w-full h-64 object-cover rounded-sm" alt="Dining 1" />
                 <img src="https://picsum.photos/400/500?random=21" className="w-full h-64 object-cover rounded-sm mt-8" alt="Dining 2" />
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Location / Journal */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="md:max-w-xl">
               <span className="block text-sm font-bold tracking-widest uppercase mb-2 text-gold-600">Location</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-royal-900">Visit Us in Narora</h2>
               <div className="mt-4 h-1 w-24 bg-gold-500"></div>
            </div>
          </div>
          
          <div className="bg-white p-2 shadow-lg rounded-sm">
             {/* Placeholder for Map - In a real app, embed Google Maps iframe here */}
             <div className="bg-stone-200 h-96 w-full flex flex-col items-center justify-center text-slate-500 relative overflow-hidden group">
                <img src="https://picsum.photos/1200/400?random=99" className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700" alt="Map Background" />
                <div className="relative z-10 bg-white p-8 shadow-xl text-center max-w-sm mx-4">
                  <MapPin className="w-10 h-10 text-gold-500 mx-auto mb-4" />
                  <h3 className="font-serif text-xl font-bold text-royal-900 mb-2">Vrindavan Palace</h3>
                  <p className="text-slate-600 mb-4">{settings.contactAddress}</p>
                  <Button size="sm" onClick={() => window.open(`https://maps.google.com/?q=${settings.contactAddress}`)}>Get Directions</Button>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};