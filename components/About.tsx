import React, { useState } from 'react';

const About: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const features = [
    {
      title: "Scam Detector",
      description: "Analyze suspicious text, emails, or social media messages with advanced natural language processing. Supports local voice dictates.",
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      badge: "Real-time AI"
    },
    {
      title: "Visual OCR Scanner",
      description: "Upload screenshots of fishy text messages, suspicious banners, or web pages. Our visual shield reads the text to check for malicious intent.",
      icon: (
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      badge: "Vision AI"
    },
    {
      title: "Threat Radar",
      description: "Get real-time indicators of trending digital scams. The radar uses dynamic intelligence to identify ongoing fraud patterns and alert you instantly.",
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 18c-5.965 0-10.8-4.835-10.8-10.8S5.035 1.2 11 1.2c5.965 0 10.8 4.835 10.8 10.8s-4.835 10.8-10.8 10.8z" />
        </svg>
      ),
      badge: "Dynamic intelligence"
    },
    {
      title: "CyberDost Companion",
      description: "Chat with your personal cybersecurity expert. Ask questions about shady emails, safety best practices, or custom security scenarios.",
      icon: (
        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      badge: "Multilingual LLM"
    },
    {
      title: "Zero-Trust Privacy",
      description: "Your safety checks and chat conversations are private. All history reports are stored strictly in your local sandbox browser storage.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      badge: "Client-side safe"
    },
    {
      title: "Emergency Response",
      description: "Equipped with official helpline info (1930) and an interactive step-by-step checklist to react swiftly if a scam has already occurred.",
      icon: (
        <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
      badge: "Actionable Guidance"
    }
  ];

  const workflow = [
    {
      step: "1",
      title: "Input & Capture",
      desc: "Paste text, dictate via local microphone, or upload a screenshot containing the suspicious contents."
    },
    {
      step: "2",
      title: "AI Analysis",
      desc: "Our defensive model, grounded with strict threat verification guidelines, parses vectors, phone indicators, and URLs."
    },
    {
      step: "3",
      title: "Instant Classification",
      desc: "Outputs classification (SAFE, SUSPICIOUS, or SCAM) instantly along with detailed reasoning and high-impact custom steps."
    },
    {
      step: "4",
      title: "Action Plan",
      desc: "Provides immediate actions to stay secure, copyable summaries to warn family members, and official emergency portals."
    }
  ];

  const faqs = [
    {
      q: "What is CyberSuraksha?",
      a: "CyberSuraksha is an AI-powered safety intelligence platform designed for citizens to instantly detect digital frauds, spam calls transcripts, phishing links, and fake financial offers. It works as an intuitive guard to protect everyday users from falling victim to cyber crimes."
    },
    {
      q: "Which languages are supported?",
      a: "To serve everyone across India, CyberSuraksha is fully localized in 7 languages: English, Hindi (हिंदी), Marathi (ಮರಾಠಿ), Tamil (தமிழ்), Telugu (తెలుగు), Bengali (বাংলা), and Kannada (ಕನ್ನಡ). You can switch between languages seamlessly in the top header."
    },
    {
      q: "Is my personal data or screenshot uploaded to a server?",
      a: "No. Privacy is our top design objective. The text extraction (OCR) and message analysis proxy securely to premium Gemini instances solely for real-time safety classification. The app does not save your records to any remote databases; your analysis history is stored strictly in your local browser state."
    },
    {
      q: "Can this prevent financial transaction loss?",
      a: "Yes, by providing timely threat intelligence and OTP scams alerts. However, if a fraud has already happened, CyberSuraksha's 'Emergency' hub provides immediate helpline guidance to dial the official cybercrime helpline '1930' and lock down financial channels instantly."
    }
  ];

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-16">
      {/* Hero Section */}
      <div className="text-center bg-white border border-slate-200 p-8 md:p-12 rounded-3xl shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-56 h-56 bg-indigo-500/5 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="bg-blue-600 p-4 rounded-3xl shadow-xl shadow-blue-100 mb-6 text-white inline-block">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight leading-none uppercase mb-2">
            About CyberSuraksha
          </h2>
          <p className="text-blue-600 font-extrabold tracking-[0.25em] text-xs uppercase mb-4">
            Citizen AI Security Shield
          </p>
          <p className="max-w-2xl text-slate-600 text-sm md:text-base leading-relaxed">
            In our rapidly growing digital India, online scam artists are targeting thousands of citizens daily. 
            <strong> CyberSuraksha</strong> is a highly accessible, intelligent shield designed to instantly identify digital fraud, SMS phishing, high-pressure threats, and malicious links before any loss occurs.
          </p>
        </div>
      </div>

      {/* Bento Grid Features */}
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-xl font-bold text-slate-800">Advanced Safety Core</h3>
          <p className="text-xs text-slate-500">Six premium defensive features at your disposal</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="p-3 bg-slate-50 group-hover:bg-blue-50/50 rounded-2xl w-fit transition-colors mb-4">
                  {f.icon}
                </div>
                <h4 className="text-base font-bold text-slate-800 mb-1">{f.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed mb-4">{f.description}</p>
              </div>
              <span className="text-[10px] uppercase font-black tracking-widest text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg w-fit">
                {f.badge}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Workflow Interactive Section */}
      <div className="bg-slate-900 text-white p-8 md:p-10 rounded-3xl relative overflow-hidden shadow-xl shadow-slate-950/10">
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-72 h-72 bg-blue-600 opacity-20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 space-y-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold">How the Defense Engine Works</h3>
            <p className="text-slate-400 text-xs">Four robust stages to analyze incoming messages safely</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {workflow.map((w, idx) => (
              <div key={idx} className="relative border border-white/10 bg-white/5 p-5 rounded-2xl flex flex-col gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center font-black text-sm shadow-md">
                  {w.step}
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-tight">{w.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cyber Safety FAQs */}
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-xl font-bold text-slate-800">Frequently Asked Questions</h3>
          <p className="text-xs text-slate-500">Know your shield and protect your digital footprint</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100 shadow-sm">
          {faqs.map((f, idx) => (
            <div key={idx} className="p-4 transition-all">
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full text-left flex items-center justify-between font-bold text-slate-800 text-sm md:text-base hover:text-blue-600 focus:outline-none py-2"
              >
                <span>{f.q}</span>
                <span className="text-slate-400 bg-slate-50 w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 ml-4 font-black">
                  {activeFaq === idx ? '−' : '+'}
                </span>
              </button>
              {activeFaq === idx && (
                <p className="text-slate-600 text-xs md:text-sm mt-3 leading-relaxed pl-1 animate-in slide-in-from-top-2 duration-300">
                  {f.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mission Manifesto Footer */}
      <div className="text-center p-6 bg-blue-50 border border-blue-100 rounded-2xl">
        <h4 className="text-sm font-black uppercase text-blue-800 tracking-widest mb-1">Our Safety Mission</h4>
        <p className="text-slate-600 text-xs max-w-xl mx-auto leading-relaxed">
          Digital security is not just a technology problem; it is a life-changing awareness tool. 
          We are committed to helping every citizen learn security principles, protect their immediate families, and quickly stop cyber fraud.
        </p>
      </div>
    </div>
  );
};

export default About;
