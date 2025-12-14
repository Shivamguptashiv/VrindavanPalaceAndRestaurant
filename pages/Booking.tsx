import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { SectionHeading, Button, Input } from '../components/UIComponents';
import { Calendar, Users, CreditCard, CheckCircle } from 'lucide-react';

export const Booking: React.FC = () => {
  const { rooms, addReservation } = useData();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const preSelectedRoomId = queryParams.get('room');

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 2,
    roomId: preSelectedRoomId || rooms[0]?.id || '',
    name: '',
    email: '',
    phone: ''
  });

  const selectedRoom = rooms.find(r => r.id === formData.roomId);
  const totalNights = 2; // Mock calculation
  const totalPrice = selectedRoom ? selectedRoom.price * totalNights : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      addReservation({
        id: Math.random().toString(36).substr(2, 9),
        guestName: formData.name,
        email: formData.email,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: formData.guests,
        roomId: formData.roomId,
        status: 'pending'
      });
      setStep(3);
    }
  };

  return (
    <div className="pt-24 pb-20 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto bg-white shadow-xl overflow-hidden rounded-sm">
          {/* Header */}
          <div className="bg-royal-900 p-8 text-white text-center">
            <h1 className="font-serif text-3xl font-bold">Secure Your Stay</h1>
            <p className="text-slate-300 mt-2">Best Rate Guarantee • No Booking Fees</p>
          </div>

          {step < 3 && (
            <div className="flex border-b border-stone-200">
              <div className={`flex-1 p-4 text-center text-sm font-bold uppercase tracking-wider ${step === 1 ? 'text-gold-600 border-b-2 border-gold-500' : 'text-slate-400'}`}>
                1. Stay Details
              </div>
              <div className={`flex-1 p-4 text-center text-sm font-bold uppercase tracking-wider ${step === 2 ? 'text-gold-600 border-b-2 border-gold-500' : 'text-slate-400'}`}>
                2. Guest Info & Payment
              </div>
            </div>
          )}

          <div className="p-8 md:p-12">
            {step === 1 && (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input 
                    type="date" 
                    label="Check In" 
                    required 
                    value={formData.checkIn} 
                    onChange={e => setFormData({...formData, checkIn: e.target.value})}
                  />
                  <Input 
                    type="date" 
                    label="Check Out" 
                    required 
                    value={formData.checkOut} 
                    onChange={e => setFormData({...formData, checkOut: e.target.value})}
                  />
                  <div className="w-full">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Guests</label>
                    <select 
                      className="w-full h-11 px-4 border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-gold-500"
                      value={formData.guests}
                      onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
                    >
                      {[1,2,3,4].map(n => <option key={n} value={n}>{n} Guests</option>)}
                    </select>
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Room Type</label>
                    <select 
                      className="w-full h-11 px-4 border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-gold-500"
                      value={formData.roomId}
                      onChange={e => setFormData({...formData, roomId: e.target.value})}
                    >
                      {rooms.map(r => <option key={r.id} value={r.id}>{r.name} (₹{r.price}/night)</option>)}
                    </select>
                  </div>
                </div>

                {selectedRoom && (
                  <div className="bg-stone-50 p-6 rounded border border-stone-200 flex items-start space-x-4">
                    <img src={selectedRoom.image} alt={selectedRoom.name} className="w-24 h-24 object-cover rounded" />
                    <div>
                      <h4 className="font-serif font-bold text-lg">{selectedRoom.name}</h4>
                      <p className="text-sm text-slate-600 mt-1">{selectedRoom.description.substring(0, 100)}...</p>
                      <div className="mt-2 text-gold-600 font-bold">₹{selectedRoom.price} / Night</div>
                    </div>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button type="submit" size="lg">Continue <Calendar className="ml-2 w-4 h-4" /></Button>
                </div>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input 
                    label="Full Name" 
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                  <Input 
                    label="Email Address" 
                    type="email" 
                    required 
                    value={formData.email} 
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                  <Input 
                    label="Phone Number" 
                    type="tel" 
                    required 
                    value={formData.phone} 
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div className="bg-stone-50 p-6 rounded border border-stone-200">
                  <h4 className="font-serif font-bold text-lg mb-4">Price Breakdown</h4>
                  <div className="flex justify-between mb-2 text-slate-600">
                    <span>{selectedRoom?.name} x {totalNights} Nights</span>
                    <span>₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between mb-2 text-slate-600">
                    <span>Taxes & Fees (18%)</span>
                    <span>₹{(totalPrice * 0.18).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mt-4 pt-4 border-t border-stone-300 font-bold text-xl text-royal-900">
                    <span>Total</span>
                    <span>₹{(totalPrice * 1.18).toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button type="button" variant="ghost" onClick={() => setStep(1)}>Back</Button>
                  <Button type="submit" size="lg">Confirm Booking <CreditCard className="ml-2 w-4 h-4" /></Button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full text-green-600 mb-6">
                  <CheckCircle size={40} />
                </div>
                <h2 className="font-serif text-3xl font-bold text-royal-900 mb-4">Reservation Confirmed!</h2>
                <p className="text-slate-600 max-w-md mx-auto mb-8">
                  Thank you, {formData.name}. Your booking at Vrindavan Palace has been confirmed. A confirmation email has been sent to {formData.email}.
                </p>
                <div className="bg-stone-50 p-6 max-w-md mx-auto rounded text-left mb-8">
                  <p className="mb-2"><strong>Reference ID:</strong> #RES-{Math.floor(Math.random()*10000)}</p>
                  <p className="mb-2"><strong>Check-in:</strong> {formData.checkIn}</p>
                  <p><strong>Room:</strong> {selectedRoom?.name}</p>
                </div>
                <Button onClick={() => window.location.href = '/'}>Return Home</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};