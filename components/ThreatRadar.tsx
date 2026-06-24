
import React, { useState, useEffect } from 'react';
import { getTrendingThreats } from '../services/geminiService';
import { ThreatAlert, LanguageCode, SUPPORTED_LANGUAGES } from '../types';

interface ThreatRadarProps {
  language: LanguageCode;
}

const ThreatRadar: React.FC<ThreatRadarProps> = ({ language }) => {
  const [alerts, setAlerts] = useState<ThreatAlert[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchRadar();
  }, [language]);

  const fetchRadar = async () => {
    setIsLoading(true);
    const data = await getTrendingThreats(language);
    setAlerts(data);
    setIsLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Threat Radar</h2>
          <p className="text-slate-500 text-sm font-medium">Trending scams localized in {SUPPORTED_LANGUAGES.find(l=>l.code===language)?.native}.</p>
        </div>
        <button 
          onClick={fetchRadar}
          disabled={isLoading}
          className="p-3 bg-white hover:bg-slate-50 rounded-2xl transition-all shadow-sm border border-slate-200"
          title="Refresh Alerts"
        >
          <svg className={`w-5 h-5 text-slate-600 ${isLoading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1,2,3].map(i => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 animate-pulse">
              <div className="h-4 bg-slate-200 rounded w-1/3 mb-4"></div>
              <div className="h-3 bg-slate-100 rounded w-full mb-2"></div>
              <div className="h-3 bg-slate-100 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      ) : alerts.length > 0 ? (
        <div className="space-y-4">
          {alerts.map((alert, idx) => (
            <div key={idx} className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all border-l-8 border-l-red-500">
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] ${
                  alert.impactLevel === 'HIGH' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                }`}>
                  {alert.impactLevel} Risk
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{alert.date}</span>
              </div>
              <h3 className="text-xl font-black text-slate-800 mb-3 tracking-tight">{alert.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6 font-medium">{alert.description}</p>
              <div className="flex items-center justify-between">
                <a 
                  href={alert.sourceUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 text-xs font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest border-b-2 border-blue-100 hover:border-blue-600 transition-all"
                >
                  Verify Source
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-16 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center shadow-inner">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-xs">Radar Clear</p>
          <p className="text-slate-500 text-sm mt-2">No trending threats found in your selected language.</p>
        </div>
      )}

      <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-2xl shadow-slate-200 overflow-hidden relative">
        <div className="relative z-10 flex gap-5 items-center">
          <div className="bg-blue-500/20 p-4 rounded-2xl border border-blue-500/30">
            <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-widest text-blue-400 mb-1">AI Language Grounding</p>
            <p className="text-xs text-white/60 leading-relaxed font-medium">Radar data is cross-verified with Google Search and localized using neural translation for maximum clarity.</p>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default ThreatRadar;
