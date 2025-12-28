
import React, { useState, useRef } from 'react';
import { getBirdAdvice } from '../services/geminiService';

const BirdAnalyzer: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image && !description) {
      alert("Please provide an image or a description of the bird.");
      return;
    }
    setLoading(true);
    setAdvice(null);
    const result = await getBirdAdvice(image || undefined, description);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <div className="bg-slate-900 text-white rounded-3xl shadow-2xl p-8 overflow-hidden relative border border-slate-800">
      <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
        <i className="fa-solid fa-microchip text-[12rem]"></i>
      </div>
      
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center">
            <div className="bg-blue-500/20 p-3 rounded-2xl mr-4 border border-blue-500/30">
              <i className="fa-solid fa-wand-magic-sparkles text-blue-400 text-xl"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">AI Identification & Help</h3>
              <p className="text-sm text-slate-400">Need help identifying the bird or condition?</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="group relative border-2 border-dashed border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-800 hover:border-blue-500/50 transition-all min-h-[200px]"
            >
              {image ? (
                <div className="relative w-full">
                  <img src={image} alt="Preview" className="h-48 w-full object-cover rounded-xl shadow-lg" />
                  <button 
                    onClick={(e) => { e.stopPropagation(); setImage(null); }}
                    className="absolute -top-2 -right-2 bg-red-500 text-white w-8 h-8 rounded-full shadow-lg flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <i className="fa-solid fa-camera text-3xl text-slate-500"></i>
                  </div>
                  <span className="text-base text-slate-300 font-semibold mb-1">Upload Photo</span>
                  <span className="text-xs text-slate-500">JPG, PNG supported</span>
                </>
              )}
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleImageChange}
              />
            </div>

            <textarea 
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none min-h-[120px] transition-all"
              placeholder="Tell us about the bird's appearance, behavior, or visible injuries..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button 
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-slate-700 disabled:to-slate-800 text-white font-bold rounded-2xl shadow-xl shadow-blue-900/20 transition-all flex items-center justify-center text-lg active:scale-[0.98]"
            >
              {loading ? (
                <><i className="fa-solid fa-spinner fa-spin mr-3"></i> Consulting AI Assistant...</>
              ) : (
                <><i className="fa-solid fa-bolt mr-3"></i> Get Identification & Advice</>
              )}
            </button>
          </div>

          <div className="flex flex-col">
            <div className={`flex-grow border border-slate-800 rounded-2xl p-6 overflow-y-auto max-h-[460px] ${advice ? 'bg-white/5' : 'bg-slate-800/30 flex items-center justify-center'}`}>
              {advice ? (
                <div className="animate-fade-in">
                  <div className="flex items-center text-blue-400 font-bold mb-4">
                    <i className="fa-solid fa-comment-medical mr-2 text-xl"></i>
                    AI Rescue Guide
                  </div>
                  <div className="text-slate-200 text-base leading-relaxed space-y-2 whitespace-pre-wrap">
                    {advice}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3">
                  <i className="fa-solid fa-robot text-4xl text-slate-700"></i>
                  <p className="text-slate-500 text-sm font-medium italic">
                    Instructions will appear here after analysis.
                  </p>
                </div>
              )}
            </div>
            <p className="mt-4 text-[10px] text-slate-500 uppercase tracking-widest text-center">
              AI can make mistakes. Always prioritize calls to professionals for critical cases.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BirdAnalyzer;
