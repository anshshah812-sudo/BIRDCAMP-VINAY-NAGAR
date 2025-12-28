
import React from 'react';
import Header from './components/Header';
import EmergencyCard from './components/EmergencyCard';
import RescueForm from './components/RescueForm';
import BirdAnalyzer from './components/BirdAnalyzer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl space-y-8">
        {/* Critical Information Alert */}
        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg shadow-sm flex items-start">
          <i className="fa-solid fa-circle-exclamation text-amber-500 mt-1 mr-3"></i>
          <div>
            <p className="text-sm text-amber-800 font-semibold">Important First Aid Tip</p>
            <p className="text-xs text-amber-700 mt-1">
              Do not give water or food to an injured bird unless specifically instructed by a professional.
            </p>
          </div>
        </div>

        <section id="emergency">
          <EmergencyCard />
        </section>

        <section id="rescue-request">
          <RescueForm />
        </section>

        {/* Heartfelt Thank You Message */}
        <section className="bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-green-600"></div>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 rounded-full mb-6 text-green-600 text-2xl">
            <i className="fa-solid fa-heart animate-pulse"></i>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-3 italic">
            "Thank you for saving the life of an innocent."
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Every small action makes a massive difference. By reaching out today, you are giving a voice to those who cannot speak for themselves. Your compassion is the bridge between a tragedy and a second chance at flight.
          </p>
        </section>

        {/* Info Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: 'fa-hand-holding-heart', title: 'Free Service', desc: '100% Volunteer driven rescue team' },
            { icon: 'fa-user-doctor', title: 'Expert Care', desc: 'Verified avian veterinarians' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm text-center border border-slate-100 transition-all duration-300 hover:border-green-200">
              <i className={`fa-solid ${item.icon} text-green-600 text-3xl mb-3`}></i>
              <h4 className="font-bold text-slate-800 text-base">{item.title}</h4>
              <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* AI Assistant at the bottom */}
        <section id="ai-help">
          <BirdAnalyzer />
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-12 mt-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-slate-400 hover:text-green-500 transition-colors"><i className="fa-brands fa-facebook-f text-xl"></i></a>
            <a href="#" className="text-slate-400 hover:text-green-500 transition-colors"><i className="fa-brands fa-instagram text-xl"></i></a>
            <a href="#" className="text-slate-400 hover:text-green-500 transition-colors"><i className="fa-brands fa-whatsapp text-xl"></i></a>
          </div>
          <h2 className="text-lg font-bold mb-2 uppercase tracking-tighter text-emerald-400">#SaveBirdsArmy</h2>
          <p className="text-slate-500 text-sm max-w-xs mx-auto mb-4">
            A community-led initiative dedicated to the protection and welfare of urban avian wildlife.
          </p>
          <div className="h-px bg-slate-800 w-full max-w-md mx-auto mb-6"></div>
          <p className="text-slate-600 text-[10px] uppercase tracking-[0.2em]">
            Bird Rescue Team © 2025 • Vinay Nagar, Mira Road
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
