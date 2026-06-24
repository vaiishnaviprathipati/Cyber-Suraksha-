
import React from 'react';

export type LanguageCode = 'en' | 'hi' | 'mr' | 'ta' | 'te' | 'bn' | 'kn';

export interface Language {
  code: LanguageCode;
  label: string;
  native: string;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिंदी' },
  { code: 'mr', label: 'Marathi', native: 'ಮರಾಠಿ' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
];

export enum ClassificationType {
  SCAM = 'SCAM',
  SUSPICIOUS = 'SUSPICIOUS',
  SAFE = 'SAFE'
}

export interface AnalysisResult {
  classification: ClassificationType;
  confidence: number;
  reason: string;
  steps: string[];
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  message: string;
  result: AnalysisResult;
}

export interface ThreatAlert {
  title: string;
  description: string;
  date: string;
  sourceUrl: string;
  impactLevel: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface NavItem {
  id: 'detector' | 'scanner' | 'radar' | 'chat' | 'history' | 'awareness' | 'emergency' | 'about';
  label: string;
  icon: React.ReactNode;
}
