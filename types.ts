export enum ViewState {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD', // AI Coach
  GENERATOR = 'GENERATOR', // Shorts Generator (formerly Editor)
}

export interface VideoIdea {
  id: string;
  type: 'short' | 'long';
  title: string;
  description: string;
  script: string;
  hashtags: string[];
  viralReason: string;
}

export interface ContentCritique {
  id: string;
  originalContext: string; // Title or concept of the "bad" video
  roast: string; // Brutal feedback
  titleCritique: string;
  newTitle: string;
  descriptionCritique: string;
  newDescription: string;
  hashtags: string[];
  newScript: string;
  visualSettings: string;
}

export interface ChannelAnalysis {
  channelName: string;
  niche: string;
  subscriberCount: string;
  globalMistakes: string[];
  critiques: ContentCritique[];
  sources?: string[];
}

export interface ScriptData {
  title: string;
  hook: string;
  body: string;
  cta: string;
  hashtags: string[];
  viralScore: number;
}

export interface ViralTopic {
  id: string;
  topic: string;
  score: number;
  reason: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  competitor?: number;
}