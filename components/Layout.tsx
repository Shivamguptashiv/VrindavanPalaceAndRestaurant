import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { useData } from '../context/DataContext';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Dining', path: '/dining' },
    { name: 'History', path: '/history' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-gradient-to-b from-black/70 to-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex flex-col items-center">
             <span className={`font-serif text-2xl font-bold tracking-wider ${isScrolled ? 'text-royal-900' : 'text-white'}`}>
               VRINDAVAN
             </span>
             <span className={`text-[10px] tracking-[0.2em] uppercase ${isScrolled ? 'text-gold-600' : 'text-gold-400'}`}>
               Palace & Restaurant
             </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium tracking-wide uppercase hover:text-gold-500 transition-colors ${
                  location.pathname === link.path ? 'text-gold-500' : (isScrolled ? 'text-slate-800' : 'text-white')
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/book" className="bg-gold-500 hover:bg-gold-600 text-white px-6 py-2 text-sm font-bold uppercase tracking-wide transition-colors">
              Book Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-gold-500"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 flex flex-col p-4 animate-fade-in-down">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="py-3 px-4 text-slate-800 hover:bg-stone-50 hover:text-gold-600 font-medium border-b border-gray-100 last:border-0"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/book" 
            onClick={() => setIsOpen(false)}
            className="mt-4 bg-gold-500 text-white py-3 text-center font-bold uppercase tracking-wide"
          >
            Check Availability
          </Link>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  const { settings } = useData();
  
  return (
    <footer className="bg-royal-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <h3 className="font-serif text-2xl font-bold mb-4 text-gold-400">Vrindavan Palace</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Experience the timeless elegance of royal India. A sanctuary of luxury, heritage, and unmatched hospitality.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-gold-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-white hover:text-gold-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-white hover:text-gold-400 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><Link to="/rooms" className="hover:text-gold-400 transition-colors">Luxury Rooms</Link></li>
              <li><Link to="/dining" className="hover:text-gold-400 transition-colors">Fine Dining</Link></li>
              <li><Link to="/history" className="hover:text-gold-400 transition-colors">Palace History</Link></li>
              <li><Link to="/blog" className="hover:text-gold-400 transition-colors">Journal</Link></li>
              <li><Link to="/admin" className="hover:text-gold-400 transition-colors">Staff Login</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-gold-500 shrink-0" />
                <span>{settings.contactAddress}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-gold-500 shrink-0" />
                <span>{settings.contactPhone}</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-gold-500 shrink-0" />
                <span>{settings.contactEmail}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-4">Subscribe to receive exclusive offers and news.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="bg-royal-800 border border-royal-700 text-white px-4 py-2 text-sm focus:outline-none focus:border-gold-500"
              />
              <button className="bg-gold-500 hover:bg-gold-600 text-white px-4 py-2 text-sm font-bold uppercase tracking-wide transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-royal-800 mt-12 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Vrindavan Palace and Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};