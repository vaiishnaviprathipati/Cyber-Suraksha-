
import React from 'react';

const Emergency: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-red-600 text-white p-8 rounded-3xl shadow-xl shadow-red-200 text-center relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-block p-4 bg-red-500 rounded-full mb-4 animate-pulse">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-2">National Helpline</h2>
          <p className="text-red-100 mb-6">If you are a victim of cybercrime, call immediately:</p>
          <a href="tel:1930" className="text-5xl font-black bg-white text-red-600 px-8 py-4 rounded-2xl inline-block hover:scale-105 transition-transform cursor-pointer">
            1930
          </a>
          <p className="mt-6 text-sm opacity-80 italic text-red-100">Available 24/7 across India</p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20"></div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Steps to Report Online
        </h3>
        
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 font-bold text-slate-600">1</div>
            <div>
              <h4 className="font-bold text-slate-800">Visit Official Portal</h4>
              <p className="text-sm text-slate-600">Go to www.cybercrime.gov.in to lodge a formal complaint.</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 font-bold text-slate-600">2</div>
            <div>
              <h4 className="font-bold text-slate-800">Keep Evidence Ready</h4>
              <p className="text-sm text-slate-600">Take screenshots of messages, transaction receipts, and phone numbers of fraudsters.</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 font-bold text-slate-600">3</div>
            <div>
              <h4 className="font-bold text-slate-800">Report to Service Provider</h4>
              <p className="text-sm text-slate-600">Report the incident to your bank or the app (WhatsApp/Instagram) where the scam occurred.</p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <a 
            href="https://www.cybercrime.gov.in" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full text-center py-4 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-900 transition-colors"
          >
            Go to National Cybercrime Portal
          </a>
        </div>
      </div>
    </div>
  );
};

export default Emergency;
