import { ViralTopic, ScriptData, ChartDataPoint } from "../types";

export const MOCK_TOPICS: ViralTopic[] = [
  { id: '1', topic: 'The Future of Quantum Computing', score: 92, reason: 'Trending in Tech News' },
  { id: '2', topic: '5 AI Tools better than ChatGPT', score: 98, reason: 'High Search Volume' },
  { id: '3', topic: 'Hidden iPhone Settings 2024', score: 85, reason: 'Evergreen Content' },
];

export const MOCK_SCRIPT: ScriptData = {
  title: "Stop Using ChatGPT Wrong! 🛑",
  hook: "You are using AI completely wrong, and it's costing you hours of time.",
  body: "Most people just ask simple questions. But if you use 'Chain of Thought' prompting, you can turn a basic answer into a PhD-level thesis. Here is the exact prompt structure you need to copy right now.",
  cta: "Subscribe for more AI hacks that save you time!",
  hashtags: ["#AI", "#ChatGPT", "#Productivity", "#TechTips"],
  viralScore: 95
};

export const VIEWS_DATA: ChartDataPoint[] = [
  { name: 'Mon', value: 4000, competitor: 2400 },
  { name: 'Tue', value: 3000, competitor: 1398 },
  { name: 'Wed', value: 2000, competitor: 9800 },
  { name: 'Thu', value: 2780, competitor: 3908 },
  { name: 'Fri', value: 1890, competitor: 4800 },
  { name: 'Sat', value: 2390, competitor: 3800 },
  { name: 'Sun', value: 3490, competitor: 4300 },
];

export const RETENTION_DATA: ChartDataPoint[] = [
  { name: '0s', value: 100 },
  { name: '5s', value: 85 },
  { name: '10s', value: 40 }, // The drop
  { name: '15s', value: 35 },
  { name: '20s', value: 32 },
  { name: '30s', value: 25 },
  { name: '45s', value: 15 },
  { name: '60s', value: 10 },
];