export interface TranscriptEntry {
  speaker: string;
  text: string;
  timestamp: string;
}

export interface SentimentPoint {
  timePoint: string;
  engagementScore: number;
  notes?: string;
}

export interface CoachingCardData {
  strengths: string[];
  missedOpportunities: string[];
  summary: string;
}

export interface AnalysisResult {
  transcript: TranscriptEntry[];
  sentimentGraph: SentimentPoint[];
  coachingCard: CoachingCardData;
}

export enum AppState {
  UPLOAD = 'UPLOAD',
  PROCESSING = 'PROCESSING',
  DASHBOARD = 'DASHBOARD',
  ERROR = 'ERROR'
}