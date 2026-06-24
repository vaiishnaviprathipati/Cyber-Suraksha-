
import React from 'react';

const Awareness: React.FC = () => {
  const scams = [
    {
      title: "OTP Scams",
      description: "Frauds pretending to be bank officials asking for your One Time Password (OTP) to 'update' your account or KYC.",
      tip: "Banks NEVER ask for OTP, PIN, or CVV over call or message.",
      icon: (
        <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
    {
      title: "Fake Job Offers",
      description: "Emails or WhatsApp messages promising high-paying work-from-home jobs but requiring a 'registration fee' first.",
      tip: "Genuine employers never ask for money during recruitment.",
      icon: (
        <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Phishing Links",
      description: "Messages claiming you've won a lottery or your account is blocked, with a link that looks like a real website.",
      tip: "Check the URL carefully. Avoid clicking short links (bit.ly, t.co) from unknown senders.",
      icon: (
        <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.826a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      )
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Cyber Awareness</h2>
        <p className="text-slate-600">Knowledge is your first line of defense against cybercriminals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {scams.map((scam, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="mb-4">{scam.icon}</div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">{scam.title}</h3>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed">{scam.description}</p>
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
              <p className="text-xs font-semibold text-blue-800 italic">Pro Tip: {scam.tip}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-4">Stay Safe Guidelines</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <li className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shrink-0">1</span>
              <p className="text-sm opacity-90">Enable 2-Factor Authentication on all your social media and bank accounts.</p>
            </li>
            <li className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shrink-0">2</span>
              <p className="text-sm opacity-90">Avoid using public Wi-Fi for banking or financial transactions.</p>
            </li>
            <li className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shrink-0">3</span>
              <p className="text-sm opacity-90">Regularly update your phone's OS and critical apps.</p>
            </li>
            <li className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shrink-0">4</span>
              <p className="text-sm opacity-90">Never share your password or credit card details via email/SMS.</p>
            </li>
          </ul>
        </div>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500 opacity-10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Awareness;
