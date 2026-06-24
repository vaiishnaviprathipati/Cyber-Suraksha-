
import React, { useState, useRef } from 'react';
import { analyzeScreenshot } from '../services/geminiService';
import { AnalysisResult, ClassificationType, LanguageCode } from '../types';

interface VisualScannerProps {
  language: LanguageCode;
}

const VisualScanner: React.FC<VisualScannerProps> = ({ language }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    try {
      const analysis = await analyzeScreenshot(image, "image/jpeg", language);
      setResult(analysis);
    } catch (err) {
      alert("Analysis failed. Please try a different image.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-2">Screenshot Scanner</h2>
        <p className="text-slate-500 text-sm mb-6">Visual analysis for phishing pages or fraudulent apps.</p>

        <div 
          onClick={() => fileInputRef.current?.click()}
          className={`aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${
            image ? 'border-blue-500 bg-blue-50/10' : 'border-slate-300 hover:border-blue-400 bg-slate-50'
          }`}
        >
          {image ? (
            <img src={image} className="h-full w-full object-contain rounded-2xl p-2" alt="Preview" />
          ) : (
            <div className="text-center p-8">
              <div className="bg-blue-100 p-4 rounded-2xl inline-block mb-3 shadow-sm">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="font-black text-slate-700 uppercase tracking-tighter">Choose Screenshot</p>
              <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-widest">Supports JPEG, PNG</p>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*" 
          />
        </div>

        {image && (
          <div className="flex gap-3 mt-6">
            <button
              onClick={handleScan}
              disabled={isAnalyzing}
              className={`flex-grow py-4 px-6 rounded-2xl font-black text-white transition-all flex items-center justify-center gap-3 uppercase text-sm tracking-widest ${
                isAnalyzing ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-100'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>AI Visual Scan</span>
                </>
              )}
            </button>
            <button 
              onClick={() => { setImage(null); setResult(null); }}
              className="px-4 py-4 rounded-2xl border border-slate-200 text-slate-500 font-black hover:bg-slate-50 text-[10px] uppercase"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {result && (
        <div className={`p-6 rounded-3xl border shadow-sm transition-all animate-in zoom-in-95 duration-500 ${
          result.classification === ClassificationType.SCAM ? 'bg-red-50 border-red-200 text-red-700 shadow-red-100' :
          result.classification === ClassificationType.SUSPICIOUS ? 'bg-amber-50 border-amber-200 text-amber-700 shadow-amber-100' : 'bg-green-50 border-green-200 text-green-700 shadow-green-100'
        }`}>
          <div className="flex items-center gap-3 mb-5">
            <span className={`px-4 py-1.5 rounded-xl text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-lg ${
               result.classification === ClassificationType.SCAM ? 'bg-red-600' :
               result.classification === ClassificationType.SUSPICIOUS ? 'bg-amber-600' : 'bg-green-600'
            }`}>
              {result.classification}
            </span>
            <span className="text-[10px] font-black opacity-60 uppercase tracking-widest">Confidence: {result.confidence}%</span>
          </div>
          <h3 className="text-sm font-black mb-2 uppercase">Deep Visual Verdict</h3>
          <p className="text-sm mb-6 leading-relaxed font-medium italic opacity-90">"{result.reason}"</p>
          
          <div className="space-y-2">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-3">Counter-Measures</p>
            {result.steps.map((step, i) => (
              <div key={i} className="flex gap-4 bg-white/50 p-4 rounded-2xl border border-current/10 text-sm font-medium items-center">
                <span className="text-lg font-black opacity-30">0{i+1}</span>
                {step}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default VisualScanner;
