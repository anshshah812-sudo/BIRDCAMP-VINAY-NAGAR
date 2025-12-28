
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-green-700 via-emerald-600 to-teal-700 text-white shadow-lg overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <i className="fa-solid fa-feather-pointed text-[12rem] rotate-12"></i>
      </div>
      
      <div className="container mx-auto px-4 py-12 flex flex-col items-center text-center relative z-10">
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20 shadow-2xl mb-6">
          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center overflow-hidden">
            <i className="fa-solid fa-dove text-5xl text-green-700"></i>
          </div>
        </div>

        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 uppercase">
            SAVE BIRDS ARMY
          </h1>
          <p className="text-emerald-50 text-lg md:text-xl font-medium opacity-90 mb-6">
            Dedicated to the rescue and rehabilitation of our avian friends.
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-semibold border border-white/10">
              <i className="fa-solid fa-location-dot mr-2"></i>
              Vinay Nagar, Mira Road
            </span>
            <span className="bg-green-500/30 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-semibold border border-white/10">
              <i className="fa-solid fa-clock mr-2"></i>
              24/7 Response
            </span>
          </div>
        </div>
      </div>
      
      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg className="relative block w-full h-[30px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-slate-50"></path>
        </svg>
      </div>
    </header>
  );
};

export default Header;
