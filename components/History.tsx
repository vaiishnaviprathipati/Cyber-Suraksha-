
import React, { useState, useEffect } from 'react';
import { HistoryItem, ClassificationType } from '../types';

const History: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [filter, setFilter] = useState<ClassificationType | 'ALL'>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    try {
      const historyJson = localStorage.getItem('cs_history');
      if (historyJson) {
        setHistory(JSON.parse(historyJson));
      }
    } catch (err) {
      console.error("Failed to load history", err);
    }
  };

  const deleteItem = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const updatedHistory = history.filter(item => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem('cs_history', JSON.stringify(updatedHistory));
    if (expandedId === id) setExpandedId(null);
  };

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear all history? This cannot be undone.")) {
      setHistory([]);
      localStorage.removeItem('cs_history');
      setExpandedId(null);
    }
  };

  const handleCopy = (e: React.MouseEvent, item: HistoryItem) => {
    e.stopPropagation();
    const result = item.result;
    const report = [
      `🛡️ CyberSuraksha Security Analysis`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `Result: ${result.classification}`,
      `Confidence: ${result.confidence}%`,
      `\nReason:`,
      result.reason,
      `\n✅ Recommended Actions:`,
      ...result.steps.map((step, idx) => `${idx + 1}. ${step}`),
      `\n━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `Stay Safe! Report cyber fraud at 1930 or visit cybercrime.gov.in`
    ].join('\n');

    navigator.clipboard.writeText(report).then(() => {
      setCopyFeedback(item.id);
      setTimeout(() => setCopyFeedback(null), 2000);
    });
  };

  const getStatusBadge = (status: ClassificationType) => {
    const colors = {
      [ClassificationType.SCAM]: 'bg-red-100 text-red-600 border-red-200',
      [ClassificationType.SUSPICIOUS]: 'bg-amber-100 text-amber-600 border-amber-200',
      [ClassificationType.SAFE]: 'bg-green-100 text-green-600 border-green-200',
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${colors[status]}`}>
        {status}
      </span>
    );
  };

  const getBorderColor = (status: ClassificationType) => {
    switch (status) {
      case ClassificationType.SCAM: return 'border-l-red-500';
      case ClassificationType.SUSPICIOUS: return 'border-l-amber-500';
      case ClassificationType.SAFE: return 'border-l-green-500';
      default: return 'border-l-slate-300';
    }
  };

  const filteredHistory = filter === 'ALL' 
    ? history 
    : history.filter(item => item.result.classification === filter);

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Analysis History</h2>
          <p className="text-slate-500 text-sm">Review your past security checks.</p>
        </div>
        {history.length > 0 && (
          <button 
            onClick={clearHistory}
            className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-wider flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear All
          </button>
        )}
      </div>

      {history.length > 0 ? (
        <>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {['ALL', ...Object.values(ClassificationType)].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type as any)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap border ${
                  filter === type 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredHistory.length > 0 ? (
              filteredHistory.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                  className={`bg-white rounded-xl border border-slate-200 border-l-4 ${getBorderColor(item.result.classification)} overflow-hidden shadow-sm transition-all cursor-pointer ${
                    expandedId === item.id ? 'ring-2 ring-blue-500/20' : 'hover:bg-slate-50'
                  }`}
                >
                  {/* Card Header */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex-grow min-w-0 pr-4">
                      <div className="flex items-center gap-2 mb-1">
                        {getStatusBadge(item.result.classification)}
                        <span className="text-[10px] text-slate-400 font-medium">
                          {new Date(item.timestamp).toLocaleDateString()} • {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 font-medium truncate italic">"{item.message}"</p>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      <button 
                        onClick={(e) => handleCopy(e, item)}
                        className={`p-2 rounded-lg transition-all border ${
                          copyFeedback === item.id 
                            ? 'bg-green-500 text-white border-green-500' 
                            : 'bg-slate-50 text-slate-400 hover:text-blue-600 border-slate-100'
                        }`}
                        title="Copy Report"
                      >
                        {copyFeedback === item.id ? (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                          </svg>
                        )}
                      </button>
                      <button 
                        onClick={(e) => deleteItem(e, item.id)}
                        className="p-2 bg-slate-50 text-slate-400 hover:text-red-500 border border-slate-100 rounded-lg transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                      <svg 
                        className={`w-4 h-4 text-slate-300 transition-transform duration-300 ${expandedId === item.id ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* Expandable Content */}
                  {expandedId === item.id && (
                    <div className="px-4 pb-4 animate-in slide-in-from-top-2 duration-300">
                      <div className="bg-slate-50 p-4 rounded-xl space-y-4 border border-slate-100">
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Detailed Reason</p>
                          <p className="text-sm text-slate-800 leading-relaxed">{item.result.reason}</p>
                        </div>
                        
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Recommended Steps</p>
                          <ul className="space-y-2">
                            {item.result.steps.map((step, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-white/60 p-2 rounded-lg border border-slate-200/50">
                                <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-[10px] font-bold">
                                  {idx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-slate-200/50">
                          <span className="text-[10px] font-bold text-slate-400">Confidence: {item.result.confidence}%</span>
                          <div className="flex-grow h-1 bg-slate-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full transition-all duration-1000 ${
                                item.result.classification === ClassificationType.SAFE ? 'bg-green-500' :
                                item.result.classification === ClassificationType.SCAM ? 'bg-red-500' : 'bg-amber-500'
                              }`}
                              style={{ width: `${item.result.confidence}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
                <p className="text-slate-400 text-sm">No items match this filter.</p>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 shadow-sm">
          <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">No History Yet</h3>
          <p className="text-slate-500 text-sm max-w-xs mx-auto mb-8">Scan your first message to start building a history of security checks.</p>
        </div>
      )}
    </div>
  );
};

export default History;
