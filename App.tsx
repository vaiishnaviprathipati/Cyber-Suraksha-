
import React, { useState, useEffect, useCallback } from 'react';
import Detector from './components/Detector';
import VisualScanner from './components/VisualScanner';
import ThreatRadar from './components/ThreatRadar';
import Chat from './components/Chat';
import History from './components/History';
import Awareness from './components/Awareness';
import Emergency from './components/Emergency';
import About from './components/About';
import { NavItem, LanguageCode, SUPPORTED_LANGUAGES, ThreatAlert } from './types';
import { getTrendingThreats } from './services/geminiService';

// Helper function to get language label from code
const getLanguageName = (code: LanguageCode) => {
  return SUPPORTED_LANGUAGES.find(l => l.code === code)?.label || 'English';
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'detector' | 'scanner' | 'radar' | 'chat' | 'history' | 'awareness' | 'emergency' | 'about'>('detector');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [highAlert, setHighAlert] = useState<ThreatAlert | null>(null);

  const navItems: NavItem[] = [
    { 
      id: 'detector', 
      label: 'Detector', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ) 
    },
    { 
      id: 'scanner', 
      label: 'Scanner', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ) 
    },
    { 
      id: 'radar', 
      label: 'Radar', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 18c-5.965 0-10.8-4.835-10.8-10.8S5.035 1.2 11 1.2c5.965 0 10.8 4.835 10.8 10.8s-4.835 10.8-10.8 10.8z" />
        </svg>
      ) 
    },
    { 
      id: 'chat', 
      label: 'CyberDost', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ) 
    },
    { 
      id: 'history', 
      label: 'History', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ) 
    },
    { 
      id: 'awareness', 
      label: 'Awareness', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ) 
    },
    { 
      id: 'emergency', 
      label: 'Emergency', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ) 
    },
    { 
      id: 'about', 
      label: 'About', 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ) 
    }
  ];

  const checkForAlerts = useCallback(async () => {
    try {
      const threats = await getTrendingThreats(language);
      // Look for any HIGH impact threat not yet dismissed
      const latestHigh = threats.find(t => t.impactLevel === 'HIGH');
      if (latestHigh) {
        const lastDismissed = localStorage.getItem('cs_last_high_alert_title');
        if (latestHigh.title !== lastDismissed) {
          setHighAlert(latestHigh);
        }
      }
    } catch (error) {
      console.error("Real-time alert check failed", error);
    }
  }, [language]);

  useEffect(() => {
    // Initial check
    checkForAlerts();
    
    // Polling every 5 minutes (300,000 ms)
    const interval = setInterval(checkForAlerts, 300000);
    return () => clearInterval(interval);
  }, [checkForAlerts]);

  const handleDismissAlert = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (highAlert) {
      localStorage.setItem('cs_last_high_alert_title', highAlert.title);
      setHighAlert(null);
    }
  };

  const handleGoToRadar = () => {
    setActiveTab('radar');
    if (highAlert) {
      localStorage.setItem('cs_last_high_alert_title', highAlert.title);
      setHighAlert(null);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'detector': return <Detector language={language} />;
      case 'scanner': return <VisualScanner language={language} />;
      case 'radar': return <ThreatRadar language={language} />;
      case 'chat': return <Chat language={language} />;
      case 'history': return <History />;
      case 'awareness': return <Awareness />;
      case 'emergency': return <Emergency />;
      case 'about': return <About />;
      default: return <Detector language={language} />;
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0 md:pt-20 bg-slate-50/50">
      {/* Real-time Alert Notification Banner */}
      {highAlert && activeTab !== 'radar' && (
        <div 
          onClick={handleGoToRadar}
          className="fixed top-20 left-4 right-4 md:top-24 md:left-1/2 md:-translate-x-1/2 md:max-w-lg z-50 bg-red-600 text-white p-4 rounded-2xl shadow-2xl shadow-red-200 flex items-center gap-4 cursor-pointer animate-in slide-in-from-top-10 duration-500 hover:bg-red-700 group"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-white/20 rounded-full animate-ping"></div>
            <div className="bg-white/20 p-2 rounded-full relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <div className="flex-grow">
            <h4 className="text-xs font-black uppercase tracking-widest mb-0.5">Urgent Threat Alert</h4>
            <p className="text-sm font-bold truncate leading-tight">{highAlert.title}</p>
          </div>
          <button 
            onClick={handleDismissAlert}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-slate-200 fixed top-0 w-full z-40 px-4 py-3 md:py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-xl shadow-md shadow-blue-100">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-800 tracking-tight leading-none uppercase">CyberSuraksha</h1>
              <p className="text-[9px] font-bold text-blue-600 tracking-[0.2em] uppercase">Citizen AI Shield</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
              <svg className="w-4 h-4 text-slate-400 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-bold text-slate-700 outline-none pr-2 py-1.5 cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.native} ({lang.label})
                  </option>
                ))}
              </select>
            </div>

            <div className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    activeTab === item.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                      : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="px-4 py-24 max-w-6xl mx-auto">
        {renderContent()}
      </main>

      {/* Mobile Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-slate-200 px-2 py-3 flex justify-between items-center z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] overflow-x-auto no-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center space-y-1 transition-all flex-1 min-w-[70px] ${
              activeTab === item.id ? 'text-blue-600' : 'text-slate-400'
            }`}
          >
            <div className={`p-2 rounded-xl transition-all ${activeTab === item.id ? 'bg-blue-50' : ''}`}>
              {item.icon}
            </div>
            <span className="text-[8px] font-bold uppercase tracking-wider">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer Info (Desktop only) */}
      <footer className="hidden md:block py-10 border-t border-slate-200 text-center">
        <p className="text-slate-400 text-sm font-medium">© 2024 CyberSuraksha. Analysis in {getLanguageName(language)} powered by Gemini AI.</p>
      </footer>
    </div>
  );
};

export default App;
