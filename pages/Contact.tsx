import React from 'react';
import { useData } from '../context/DataContext';
import { SectionHeading, Button, Input, TextArea } from '../components/UIComponents';
import { MapPin, Phone, Mail } from 'lucide-react';

export const Contact: React.FC = () => {
  const { settings } = useData();

  return (
    <div className="animate-fade-in pt-24 pb-20">
      <div className="bg-royal-900 text-white py-20 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            We are here to assist you with your reservations and inquiries.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <SectionHeading title="Get in Touch" subtitle="Information" center={false} />
            <div className="space-y-8 mb-12">
              <div className="flex items-start">
                <div className="bg-gold-100 p-3 rounded-full mr-4 text-gold-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-royal-900">Address</h3>
                  <p className="text-slate-600">{settings.contactAddress}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-gold-100 p-3 rounded-full mr-4 text-gold-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-royal-900">Phone</h3>
                  <p className="text-slate-600">{settings.contactPhone}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-gold-100 p-3 rounded-full mr-4 text-gold-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-royal-900">Email</h3>
                  <p className="text-slate-600">{settings.contactEmail}</p>
                </div>
              </div>
            </div>

            {/* Placeholder Map */}
            <div className="bg-stone-200 h-64 w-full rounded-sm flex items-center justify-center text-slate-500">
              <span className="flex items-center"><MapPin className="mr-2" /> Google Map Embed Placeholder</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 shadow-lg border border-stone-100">
            <h3 className="font-serif text-2xl font-bold mb-6 text-royal-900">Send us a Message</h3>
            <form className="space-y-6">
              <Input label="Your Name" placeholder="John Doe" />
              <Input label="Email Address" type="email" placeholder="john@example.com" />
              <Input label="Subject" placeholder="Reservation Inquiry" />
              <TextArea label="Message" rows={5} placeholder="How can we help you?" />
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};