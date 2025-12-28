
import React, { useState } from 'react';
import { BirdCondition, BirdSpecies } from '../types';

const RescueForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    birdType: '',
    condition: '',
    liveLocationUrl: ''
  });
  const [loadingLocation, setLoadingLocation] = useState(false);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const url = `https://maps.google.com/?q=${lat},${lon}`;
        setFormData(prev => ({ ...prev, liveLocationUrl: url }));
        setLoadingLocation(false);
        alert("Live location successfully attached! ✅");
      },
      (err) => {
        setLoadingLocation(false);
        alert("Location access denied. Please manually describe your location ❌");
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*Bird Rescue Request 🐦*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Location:* ${formData.location}%0A` +
      `*Bird:* ${formData.birdType}%0A` +
      `*Condition:* ${formData.condition}%0A` +
      `*Live Location:* ${formData.liveLocationUrl || 'Not shared'}`;

    window.open(`https://wa.me/917400421024?text=${message}`, '_blank');
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border-t-8 border-green-600 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Request Rescue</h2>
        <i className="fa-solid fa-dove text-green-600 text-3xl"></i>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 flex-grow">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Your Name</label>
          <div className="relative">
            <span className="absolute left-3 top-3 text-slate-400"><i className="fa-solid fa-user"></i></span>
            <input 
              required
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              placeholder="Full name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-slate-400"><i className="fa-solid fa-phone"></i></span>
              <input 
                required
                type="tel"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                placeholder="Active number"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Landmark / Area</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-slate-400"><i className="fa-solid fa-map-pin"></i></span>
              <input 
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                placeholder="Nearby shop or area"
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Type of Bird</label>
            <select 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none appearance-none"
              value={formData.birdType}
              onChange={(e) => setFormData(prev => ({ ...prev, birdType: e.target.value }))}
            >
              <option value="">Choose Bird</option>
              {Object.values(BirdSpecies).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Bird Condition</label>
            <select 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none appearance-none"
              value={formData.condition}
              onChange={(e) => setFormData(prev => ({ ...prev, condition: e.target.value }))}
            >
              <option value="">Choose Condition</option>
              {Object.values(BirdCondition).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <button 
          type="button"
          onClick={handleGetLocation}
          className={`w-full py-3 rounded-xl border-2 transition-all flex items-center justify-center font-bold ${
            formData.liveLocationUrl 
              ? 'border-green-500 bg-green-50 text-green-700' 
              : 'border-blue-500 bg-blue-50 text-blue-700 hover:bg-blue-100'
          }`}
        >
          {loadingLocation ? (
            <i className="fa-solid fa-circle-notch fa-spin mr-2"></i>
          ) : (
            <i className={`fa-solid ${formData.liveLocationUrl ? 'fa-check-circle' : 'fa-location-crosshairs'} mr-2`}></i>
          )}
          {formData.liveLocationUrl ? 'Location Attached' : 'Share Live Location'}
        </button>

        <button 
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-green-700 to-green-600 text-white font-extrabold rounded-xl shadow-lg hover:shadow-green-200 transform transition-all active:scale-95 flex items-center justify-center text-lg"
        >
          <i className="fa-brands fa-whatsapp mr-2 text-2xl"></i>
          Send WhatsApp Request
        </button>
        
        <div className="pt-4 border-t border-slate-100 mt-6 text-center">
            <p className="text-sm font-bold text-green-700 italic">
                Thank you for saving the life of an innocent.
            </p>
            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-tight">
                Our team will contact you shortly after the message is sent.
            </p>
        </div>
      </form>
    </div>
  );
};

export default RescueForm;
