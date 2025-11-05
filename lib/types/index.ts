export interface User {
  id: string;
  email: string;
  name: string;
  plan: 'free' | 'pro' | 'premium';
  wordLimit: number;
  checksRemaining: number;
}

export interface PlagiarismResult {
  id: string;
  text: string;
  overallScore: number;
  matches: PlagiarismMatch[];
  wordCount: number;
  timestamp: string;
}

export interface PlagiarismMatch {
  source: string;
  url: string;
  matchedText: string;
  similarity: number;
}

export interface Citation {
  id: string;
  style: CitationStyle;
  sourceType: SourceType;
  metadata: CitationMetadata;
  formattedCitation: string;
}

export type CitationStyle = 
  | 'APA' 
  | 'MLA' 
  | 'Chicago' 
  | 'Harvard' 
  | 'Vancouver' 
  | 'IEEE' 
  | 'AMA' 
  | 'ACS' 
  | 'OSCOLA' 
  | 'CSE';

export type SourceType = 'URL' | 'DOI' | 'ISBN' | 'Text';

export interface CitationMetadata {
  title?: string;
  author?: string;
  year?: string;
  publisher?: string;
  url?: string;
  doi?: string;
  isbn?: string;
  volume?: string;
  issue?: string;
  pages?: string;
}

export type EnhancementType = 
  | 'rewrite' 
  | 'summarize' 
  | 'expand' 
  | 'simplify' 
  | 'professional' 
  | 'casual';

export interface EnhancementResult {
  id: string;
  originalText: string;
  enhancedText: string;
  type: EnhancementType;
  language: string;
  timestamp: string;
}

export interface GrammarResult {
  id: string;
  text: string;
  issues: GrammarIssue[];
  score: number;
  timestamp: string;
}

export interface GrammarIssue {
  type: 'spelling' | 'grammar' | 'punctuation' | 'style';
  message: string;
  position: { start: number; end: number };
  suggestions: string[];
  severity: 'low' | 'medium' | 'high';
}

export interface AIDetectorResult {
  id: string;
  text: string;
  aiProbability: number;
  humanProbability: number;
  analysis: string;
  timestamp: string;
}

export interface EssayCheckResult {
  id: string;
  text: string;
  readabilityScore: number;
  grammarScore: number;
  structureScore: number;
  overallScore: number;
  suggestions: string[];
  timestamp: string;
}
