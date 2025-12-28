
import React from 'react';

const EmergencyCard: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border-l-8 border-red-500 transform hover:scale-[1.02] transition-transform duration-300">
      <div className="flex items-center mb-4">
        <div className="bg-red-100 p-3 rounded-xl mr-4">
          <i className="fa-solid fa-kit-medical text-red-600 text-2xl animate-pulse"></i>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Found a Bird in Trouble?</h2>
          <p className="text-slate-600 text-sm">Our team is available for fast response.</p>
        </div>
      </div>
      <a 
        href="tel:+917400421024" 
        className="flex items-center justify-center w-full bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-200 hover:shadow-red-300 transition-all active:scale-95 text-lg uppercase tracking-wider"
      >
        <i className="fa-solid fa-phone-volume mr-3 animate-bounce"></i>
        Call For Rescue Now
      </a>
      <p className="text-center text-xs text-slate-400 mt-4 font-medium uppercase tracking-widest">Available 24/7 for Critical Cases</p>
    </div>
  );
};

export default EmergencyCard;
