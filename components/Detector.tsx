
import React, { useState, useEffect, useRef } from 'react';
import { analyzeMessage } from '../services/geminiService';
import { AnalysisResult, ClassificationType, HistoryItem, LanguageCode, SUPPORTED_LANGUAGES } from '../types';

interface DetectorProps {
  language: LanguageCode;
}

interface ErrorState {
  message: string;
  resolution: string;
  type: 'MIC' | 'API' | 'CLIPBOARD' | 'GENERAL';
}

const Detector: React.FC<DetectorProps> = ({ language }) => {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<ErrorState | null>(null);
  const [copied, setCopied] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const recognitionRef = useRef<any>(null);

  // Map app language codes to Speech Recognition locales
  const localeMap: Record<LanguageCode, string> = {
    en: 'en-IN',
    hi: 'hi-IN',
    mr: 'mr-IN',
    ta: 'ta-IN',
    te: 'te-IN',
    bn: 'bn-IN',
    kn: 'kn-IN'
  };

  useEffect(() => {
    // Initialize Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(prev => prev ? `${prev} ${transcript}` : transcript);
        setIsListening(false);
        setError(null);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        
        switch (event.error) {
          case 'not-allowed':
            setError({
              type: 'MIC',
              message: "Microphone access is blocked.",
              resolution: "Please click the 'lock' icon in your browser's address bar and allow 'Microphone' permissions for this site."
            });
            break;
          case 'no-speech':
            setError({
              type: 'MIC',
              message: "No speech was detected.",
              resolution: "Try speaking more clearly or check if your microphone is working correctly."
            });
            break;
          case 'network':
            setError({
              type: 'MIC',
              message: "Voice input network error.",
              resolution: "Please check your internet connection and try again."
            });
            break;
          default:
            setError({
              type: 'MIC',
              message: `Voice input failed: ${event.error}`,
              resolution: "Try refreshing the page or using manual text input."
            });
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      setError({
        type: 'MIC',
        message: "Speech recognition not supported.",
        resolution: "Your current browser does not support voice input. Please try using Google Chrome or Microsoft Edge."
      });
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setError(null);
      recognitionRef.current.lang = localeMap[language] || 'en-IN';
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error("Failed to start recognition:", err);
        setIsListening(false);
      }
    }
  };

  const saveToHistory = (message: string, analysis: AnalysisResult) => {
    try {
      const historyJson = localStorage.getItem('cs_history');
      const history: HistoryItem[] = historyJson ? JSON.parse(historyJson) : [];
      
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        message,
        result: analysis
      };

      const updatedHistory = [newItem, ...history].slice(0, 50);
      localStorage.setItem('cs_history', JSON.stringify(updatedHistory));
    } catch (err) {
      console.error("Failed to save history", err);
    }
  };

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    
    setIsAnalyzing(true);
    setError(null);
    setResult(null);
    setCopied(false);

    try {
      const analysis = await analyzeMessage(inputText, language);
      setResult(analysis);
      saveToHistory(inputText, analysis);
    } catch (err: any) {
      console.error("Analysis Error:", err);
      if (err.message?.includes('API_KEY')) {
        setError({
          type: 'API',
          message: "Secure Analysis Unavailable.",
          resolution: "There is an issue with the AI service configuration. Please contact support or try again later."
        });
      } else if (!navigator.onLine) {
        setError({
          type: 'API',
          message: "You are currently offline.",
          resolution: "CyberSuraksha requires an active internet connection to perform deep analysis. Please check your network."
        });
      } else {
        setError({
          type: 'API',
          message: "Deep Analysis Failed.",
          resolution: "Our AI shield encountered an unexpected error. Please try again with a shorter message or refresh the app."
        });
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (!text) {
        setError({
          type: 'CLIPBOARD',
          message: "Clipboard is empty.",
          resolution: "Copy a suspicious message first, then click 'Paste'."
        });
        return;
      }
      setInputText(text);
      setError(null);
    } catch (err) {
      setError({
        type: 'CLIPBOARD',
        message: "Clipboard access denied.",
        resolution: "Please paste the text manually using Ctrl+V (or long-press on mobile)."
      });
    }
  };

  const handleClear = () => {
    setInputText('');
    setResult(null);
    setError(null);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    const report = [
      `🛡️ CyberSuraksha Analysis`,
      `Result: ${result.classification}`,
      `Reason: ${result.reason}`,
      `Steps:`,
      ...result.steps.map((s, i) => `${i + 1}. ${s}`)
    ].join('\n');
    navigator.clipboard.writeText(report).then(() => setCopied(true));
  };

  const getStatusColor = (status: ClassificationType) => {
    switch (status) {
      case ClassificationType.SCAM: return 'text-red-600 bg-red-50 border-red-200';
      case ClassificationType.SUSPICIOUS: return 'text-amber-600 bg-amber-50 border-amber-200';
      case ClassificationType.SAFE: return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getBadgeColor = (status: ClassificationType) => {
    switch (status) {
      case ClassificationType.SCAM: return 'bg-red-600';
      case ClassificationType.SUSPICIOUS: return 'bg-amber-600';
      case ClassificationType.SAFE: return 'bg-green-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 relative overflow-hidden">
        {/* Voice Listening Overlay */}
        {isListening && (
          <div className="absolute inset-0 bg-blue-600/90 z-20 flex flex-col items-center justify-center text-white backdrop-blur-sm animate-in fade-in duration-300">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-white/20 rounded-full animate-ping scale-150"></div>
              <div className="absolute inset-0 bg-white/10 rounded-full animate-pulse scale-[2]"></div>
              <div className="relative bg-white p-6 rounded-full shadow-2xl">
                <svg className="w-10 h-10 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                  <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-black uppercase tracking-widest mb-2">Listening...</h3>
            <p className="text-blue-100 text-sm font-medium">Speak now in {SUPPORTED_LANGUAGES.find(l=>l.code===language)?.native}</p>
            <button 
              onClick={toggleListening}
              className="mt-8 px-6 py-2 bg-white/20 hover:bg-white/30 rounded-full text-xs font-bold uppercase tracking-widest transition-all border border-white/30"
            >
              Cancel
            </button>
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-1">Message Analyzer</h2>
            <p className="text-slate-500 text-sm">Review suspicious text or speech in {SUPPORTED_LANGUAGES.find(l=>l.code===language)?.native}.</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={toggleListening}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
                isListening 
                ? 'bg-red-500 text-white border-red-500 animate-pulse' 
                : 'bg-blue-50 text-blue-600 hover:bg-blue-100 border-blue-100'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-20a3 3 0 013 3v10a3 3 0 01-3 3 3 3 0 01-3-3V3a3 3 0 013-3z" />
              </svg>
              {isListening ? 'Stop' : 'Voice Input'}
            </button>
            <button 
              onClick={handlePaste}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all border border-slate-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Paste
            </button>
          </div>
        </div>
        
        <textarea
          className="w-full h-40 p-5 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all resize-none outline-none text-slate-700 bg-slate-50/50 font-medium text-sm leading-relaxed"
          placeholder="Example: 'Your bank account is blocked. Click here to verify...'"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        
        <div className="flex gap-3 mt-5">
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !inputText.trim()}
            className={`flex-grow py-4 px-6 rounded-2xl font-black text-sm text-white transition-all flex items-center justify-center gap-3 uppercase tracking-widest ${
              isAnalyzing ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-100'
            }`}
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <span>Analyze Now</span>
            )}
          </button>
          
          <button
            onClick={handleClear}
            disabled={!inputText && !result}
            className="px-6 py-4 rounded-2xl border border-slate-200 text-slate-500 font-bold hover:bg-slate-50 transition-colors disabled:opacity-50 text-xs uppercase"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Enhanced Actionable Error Alert */}
      {error && (
        <div className="p-5 bg-red-50 border border-red-200 rounded-3xl animate-in fade-in zoom-in-95 duration-300 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-red-100 rounded-xl text-red-600 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-black text-red-700 uppercase tracking-tight">{error.message}</h3>
              <p className="text-xs text-red-600/80 font-medium leading-relaxed">{error.resolution}</p>
              <button 
                onClick={() => setError(null)}
                className="text-[10px] font-black text-red-700 uppercase tracking-widest mt-2 hover:underline"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {result && (
        <div className={`p-6 rounded-3xl border shadow-sm ${getStatusColor(result.classification)} animate-in slide-in-from-bottom-6 duration-500`}>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1.5 rounded-xl text-white text-[10px] font-black uppercase tracking-widest ${getBadgeColor(result.classification)} shadow-lg`}>
                {result.classification}
              </span>
              <span className="text-xs font-bold opacity-70">Confidence: {result.confidence}%</span>
            </div>
            
            <button
              onClick={handleCopy}
              className={`p-2 rounded-xl transition-all border ${
                copied ? 'bg-green-600 text-white border-green-600' : 'bg-white/50 border-current'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </button>
          </div>
          
          <div className="bg-white/50 p-5 rounded-2xl mb-5 border border-current/10">
            <h3 className="text-sm font-black mb-2 uppercase tracking-tight">AI Reasoning</h3>
            <p className="text-slate-800 leading-relaxed font-medium text-sm italic">"{result.reason}"</p>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Safety Checklist</h4>
            <div className="grid grid-cols-1 gap-2">
              {result.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white/40 p-4 rounded-xl border border-current/10">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 text-[10px] font-black border border-current/20 shadow-sm">
                    {idx + 1}
                  </span>
                  <p className="text-sm font-medium leading-snug">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CyberSuraksha Description & Quick Introduction */}
      {!result && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50/50 border border-blue-100 p-5 rounded-3xl flex items-start gap-4 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-blue-600 p-2.5 rounded-2xl text-white shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-black text-blue-950 uppercase tracking-tight mb-1">About CyberSuraksha</h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-2.5">
              CyberSuraksha is a smart, citizen-focused AI guardian designed to shield you from modern digital scams, fraudulent caller scripts, phishing hyperlinks, and financial registration traps.
            </p>
            <div className="text-[10px] font-bold text-blue-700 uppercase tracking-wider flex items-center gap-1">
              <span>💡 Tip: Click on the "About" navigation tab above to explore full features and safety guides!</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Detector;
