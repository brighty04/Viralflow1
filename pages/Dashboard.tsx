import React, { useState } from 'react';
import { 
  Search, Bot, Sparkles, TrendingUp, AlertTriangle, 
  ArrowRight, Copy, Youtube, FileText, Hash, Film, 
  MonitorPlay, Flame, Settings2, Globe
} from 'lucide-react';
import { analyzeChannel } from '../services/geminiService';
import { ChannelAnalysis, ContentCritique, VideoIdea } from '../types';

interface DashboardProps {
  onUseIdea: (idea: VideoIdea) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onUseIdea }) => {
  const [mode, setMode] = useState<'select' | 'input' | 'results'>('select');
  const [analysisType, setAnalysisType] = useState<'channel' | 'video'>('channel');
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ChannelAnalysis | null>(null);

  const startAnalysis = (type: 'channel' | 'video') => {
    setAnalysisType(type);
    setMode('input');
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setIsAnalyzing(true);
    setAnalysis(null);
    
    try {
      const result = await analyzeChannel(url, analysisType);
      setAnalysis(result);
      setMode('results');
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const convertCritiqueToIdea = (c: ContentCritique): VideoIdea => ({
     id: c.id,
     type: 'short',
     title: c.newTitle,
     description: c.newDescription,
     script: c.newScript,
     hashtags: c.hashtags,
     viralReason: "AI Fixed Version"
  });

  // 1. Selection Screen (Tool Design)
  if (mode === 'select') {
    return (
      <div className="min-h-full flex flex-col items-center justify-center p-6 animate-fadeIn">
         <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">AI Content Coach</h1>
            <p className="text-zinc-400 max-w-xl mx-auto text-lg">
               Choose how you want to be audited. I will be brutal, but I will make you viral.
            </p>
         </div>

         <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full">
            <button 
               onClick={() => startAnalysis('channel')}
               className="group relative bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-left hover:border-brand-indigo transition-all hover:scale-[1.02] shadow-2xl"
            >
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Youtube size={120} />
               </div>
               <div className="w-14 h-14 bg-brand-indigo/10 rounded-2xl flex items-center justify-center mb-6 text-brand-indigo group-hover:bg-brand-indigo group-hover:text-white transition-colors">
                  <MonitorPlay size={28} />
               </div>
               <h2 className="text-2xl font-bold text-white mb-2">Full Channel Audit</h2>
               <p className="text-zinc-400">
                  Analyze your niche, identify pattern mistakes across your recent uploads, and get a strategic overhaul.
               </p>
            </button>

            <button 
               onClick={() => startAnalysis('video')}
               className="group relative bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-left hover:border-brand-pink transition-all hover:scale-[1.02] shadow-2xl"
            >
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Film size={120} />
               </div>
               <div className="w-14 h-14 bg-brand-pink/10 rounded-2xl flex items-center justify-center mb-6 text-brand-pink group-hover:bg-brand-pink group-hover:text-white transition-colors">
                  <Flame size={28} />
               </div>
               <h2 className="text-2xl font-bold text-white mb-2">Single Video Roast</h2>
               <p className="text-zinc-400">
                  Paste a specific video or short URL. I'll roast it frame-by-frame (simulated) and rewrite the entire thing.
               </p>
            </button>
         </div>
      </div>
    );
  }

  // 2. Input Screen
  if (mode === 'input') {
     return (
        <div className="min-h-full flex flex-col items-center justify-center p-6 animate-fadeIn">
           <button onClick={() => setMode('select')} className="absolute top-8 left-8 text-zinc-500 hover:text-white flex items-center gap-2">
              <ArrowRight className="rotate-180" size={16} /> Back
           </button>
           
           <div className="w-full max-w-2xl text-center">
              <div className="mb-8">
                 <Bot size={48} className="text-white mx-auto mb-4" />
                 <h2 className="text-3xl font-bold text-white mb-2">
                    {analysisType === 'channel' ? 'Paste your Channel URL' : 'Paste your Video URL'}
                 </h2>
                 <p className="text-zinc-400">I'm ready to analyze.</p>
              </div>

              <form onSubmit={handleAnalyze} className="relative">
                 <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder={analysisType === 'channel' ? "https://youtube.com/@channel" : "https://youtube.com/shorts/..."}
                    className="w-full bg-zinc-900 border border-zinc-700 text-white text-lg rounded-2xl py-6 pl-8 pr-20 focus:outline-none focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo transition-all shadow-xl"
                    autoFocus
                 />
                 <button 
                    type="submit" 
                    disabled={isAnalyzing}
                    className="absolute right-3 top-3 bottom-3 bg-brand-indigo hover:bg-indigo-500 text-white rounded-xl px-6 flex items-center justify-center transition-colors disabled:opacity-50"
                 >
                    {isAnalyzing ? (
                       <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                       <ArrowRight size={24} />
                    )}
                 </button>
              </form>
           </div>
        </div>
     );
  }

  // 3. Results Screen
  return (
    <div className="min-h-full p-6 max-w-6xl mx-auto animate-fadeIn">
       <button onClick={() => setMode('select')} className="mb-6 text-zinc-500 hover:text-white flex items-center gap-2">
          <ArrowRight className="rotate-180" size={16} /> Start Over
       </button>

      {analysis && (
        <div className="space-y-10 pb-20">
          
          {/* Header Info */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
               <h2 className="text-3xl font-bold text-white">{analysis.channelName}</h2>
               <div className="flex gap-4 text-zinc-400 mt-1">
                  <span>{analysis.subscriberCount} Subscribers</span>
                  <span>•</span>
                  <span>{analysis.niche}</span>
               </div>
             </div>
          </div>

          {/* Global Mistakes Section */}
          <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-8">
             <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <AlertTriangle className="mr-3 text-red-500" size={28} />
                Global Channel Failures
             </h2>
             <div className="grid md:grid-cols-3 gap-6">
                {analysis.globalMistakes.map((mistake, i) => (
                   <div key={i} className="flex items-start">
                      <span className="text-red-500 font-bold mr-3 text-xl">0{i+1}</span>
                      <p className="text-zinc-300 font-medium">{mistake}</p>
                   </div>
                ))}
             </div>
          </div>

          <div className="flex items-center justify-between">
             <h2 className="text-2xl font-bold text-white flex items-center">
                <Flame className="mr-2 text-brand-pink" />
                Content Roast & Fix
             </h2>
             <span className="text-xs font-mono text-zinc-500 uppercase border border-zinc-800 px-2 py-1 rounded">Brutal Mode: ON</span>
          </div>

          {/* Detailed Critiques */}
          <div className="grid gap-12">
             {analysis.critiques.map((critique) => (
                <div key={critique.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
                   
                   {/* Header: The Roast */}
                   <div className="bg-zinc-950 p-8 border-b border-zinc-800 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                         <Flame size={200} />
                      </div>
                      <div className="relative z-10">
                         <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Analyzing: {critique.originalContext}</div>
                         <h3 className="text-xl md:text-2xl font-bold text-white mb-4 italic">
                            "{critique.roast}"
                         </h3>
                         <div className="flex gap-2">
                           <span className="px-3 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded-full">Retention Killer</span>
                           <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-xs font-bold rounded-full">Boring Hook</span>
                         </div>
                      </div>
                   </div>

                   {/* The Fix Grid */}
                   <div className="p-8 grid md:grid-cols-2 gap-12">
                      
                      {/* Left: Metadata Fix */}
                      <div className="space-y-8">
                         <div>
                            <h4 className="flex items-center text-sm font-bold text-zinc-500 uppercase mb-3">
                               <FileText size={16} className="mr-2" /> Title Surgery
                            </h4>
                            <div className="bg-red-900/10 border border-red-900/20 p-3 rounded-lg mb-2 text-sm text-red-300 line-through opacity-70">
                               {critique.originalContext}
                            </div>
                            <div className="text-xs text-red-400 mb-4 flex items-center"><AlertTriangle size={12} className="mr-1"/> {critique.titleCritique}</div>
                            
                            <div className="bg-green-900/10 border border-green-500/20 p-4 rounded-xl">
                               <div className="text-green-400 font-bold text-lg mb-1">{critique.newTitle}</div>
                               <div className="text-xs text-green-500/70">Recommended Viral Title</div>
                            </div>
                         </div>

                         <div>
                            <h4 className="flex items-center text-sm font-bold text-zinc-500 uppercase mb-3">
                               <Hash size={16} className="mr-2" /> Description & Tags
                            </h4>
                            <div className="text-sm text-zinc-400 mb-2 italic">"{critique.descriptionCritique}"</div>
                            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                               <p className="text-zinc-300 text-sm mb-3">{critique.newDescription}</p>
                               <div className="flex flex-wrap gap-2">
                                  {critique.hashtags.map(tag => (
                                     <span key={tag} className="text-xs text-brand-indigo bg-brand-indigo/10 px-2 py-1 rounded">{tag}</span>
                                  ))}
                               </div>
                            </div>
                         </div>
                      </div>

                      {/* Right: Script & Visuals */}
                      <div className="space-y-8">
                         <div>
                            <div className="flex justify-between items-center mb-3">
                               <h4 className="flex items-center text-sm font-bold text-zinc-500 uppercase">
                                  <Film size={16} className="mr-2" /> New Viral Script
                               </h4>
                               <button onClick={() => copyToClipboard(critique.newScript)} className="text-xs flex items-center text-brand-indigo hover:text-white transition-colors">
                                  <Copy size={12} className="mr-1"/> Copy
                               </button>
                            </div>
                            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5 text-sm leading-relaxed whitespace-pre-line text-zinc-300 h-64 overflow-y-auto custom-scrollbar">
                               {critique.newScript}
                            </div>
                         </div>

                         <div>
                            <h4 className="flex items-center text-sm font-bold text-zinc-500 uppercase mb-3">
                               <Settings2 size={16} className="mr-2" /> Production Settings
                            </h4>
                            <div className="bg-brand-indigo/5 border border-brand-indigo/10 rounded-xl p-4 text-sm text-zinc-300">
                               {critique.visualSettings}
                            </div>
                         </div>

                         <button 
                            onClick={() => onUseIdea(convertCritiqueToIdea(critique))}
                            className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center shadow-lg shadow-white/5"
                         >
                            <Sparkles size={18} className="mr-2" />
                            Generate This Video Now
                         </button>
                      </div>

                   </div>
                </div>
             ))}
          </div>

          {/* Sources Section */}
          {analysis.sources && analysis.sources.length > 0 && (
             <div className="border-t border-zinc-800 pt-8 mt-12">
                <div className="flex items-center gap-2 mb-4 text-zinc-500">
                   <Globe size={16} />
                   <h4 className="text-sm font-bold uppercase tracking-wider">Analysis Sources</h4>
                </div>
                <div className="flex flex-wrap gap-3">
                   {analysis.sources.map((source, i) => (
                      <a 
                        key={i} 
                        href={source} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white px-3 py-2 rounded-lg border border-zinc-800 transition-colors truncate max-w-xs block"
                      >
                         {new URL(source).hostname}{new URL(source).pathname}
                      </a>
                   ))}
                </div>
             </div>
          )}

        </div>
      )}
    </div>
  );
};