import React, { useState } from 'react';
import { Sparkles, ArrowRight, Copy, RefreshCw, Wand2 } from 'lucide-react';
import { MOCK_TOPICS, MOCK_SCRIPT } from '../services/mockData';
import { generateScriptFromTopic } from '../services/geminiService';
import { ScriptData, ViewState } from '../types';

interface StrategyProps {
  onGenerateVideo: (script: ScriptData) => void;
}

export const Strategy: React.FC<StrategyProps> = ({ onGenerateVideo }) => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [script, setScript] = useState<ScriptData | null>(null);

  const handleGenerateScript = async (topic: string) => {
    setSelectedTopic(topic);
    setIsGenerating(true);
    setScript(null);

    try {
      // Try to use real Gemini API first
      const data = await generateScriptFromTopic(topic);
      setScript(data);
    } catch (e) {
      console.warn("Gemini API failed or key missing, using mock data for prototype");
      // Fallback to mock for prototype
      setTimeout(() => {
        setScript({
           ...MOCK_SCRIPT,
           title: `Viral: ${topic.substring(0, 20)}...`
        });
        setIsGenerating(false);
      }, 2000);
      return; 
    }
    
    setIsGenerating(false);
  };

  return (
    <div className="h-full flex flex-col md:flex-row">
      {/* Left Panel: Topics */}
      <div className="w-full md:w-1/3 border-r border-zinc-800 p-6 overflow-y-auto">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <Sparkles className="mr-2 text-brand-pink" size={24} />
          Viral Predictions
        </h2>
        <div className="space-y-4">
          {MOCK_TOPICS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleGenerateScript(item.topic)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 group ${
                selectedTopic === item.topic
                  ? 'bg-zinc-900 border-brand-indigo ring-1 ring-brand-indigo'
                  : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    item.score > 90 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  Viral Score: {item.score}
                </span>
              </div>
              <h3 className="text-white font-medium mb-1 group-hover:text-brand-indigo transition-colors">{item.topic}</h3>
              <p className="text-zinc-500 text-xs">{item.reason}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Right Panel: Script Editor */}
      <div className="flex-1 p-6 overflow-y-auto bg-zinc-950/50">
        {!selectedTopic ? (
          <div className="h-full flex flex-col items-center justify-center text-zinc-500 opacity-50">
            <Wand2 size={48} className="mb-4" />
            <p>Select a predicted topic to generate a script</p>
          </div>
        ) : isGenerating ? (
          <div className="h-full flex flex-col items-center justify-center">
            <div className="relative w-24 h-24">
               <div className="absolute inset-0 border-4 border-zinc-800 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-t-brand-indigo border-r-brand-pink border-b-transparent border-l-transparent rounded-full animate-spin"></div>
            </div>
            <p className="mt-6 text-zinc-400 font-mono text-sm animate-pulse">Analyzing viral patterns...</p>
          </div>
        ) : script ? (
          <div className="max-w-2xl mx-auto animate-fadeIn">
            <div className="mb-6 flex justify-between items-center">
               <h2 className="text-xl font-bold text-white">Script Studio</h2>
               <button 
                onClick={() => onGenerateVideo(script)}
                className="bg-white text-black hover:bg-zinc-200 px-5 py-2 rounded-lg font-semibold flex items-center transition-colors shadow-lg shadow-white/10">
                 <span>Generate Video Assets</span>
                 <ArrowRight size={18} className="ml-2" />
               </button>
            </div>

            <div className="space-y-6">
              <div className="group">
                <label className="block text-xs font-medium text-zinc-500 mb-1 uppercase tracking-wider">Title</label>
                <input 
                  type="text" 
                  defaultValue={script.title}
                  className="w-full bg-transparent text-2xl font-bold text-white border-b border-zinc-800 focus:border-brand-indigo focus:outline-none py-2"
                />
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 relative group hover:border-zinc-700 transition-colors">
                <div className="absolute -left-3 top-6 bg-brand-pink text-white text-[10px] font-bold px-2 py-1 rounded rotate-[-90deg]">HOOK</div>
                <textarea 
                  className="w-full bg-transparent text-zinc-200 resize-none focus:outline-none min-h-[60px]"
                  defaultValue={script.hook}
                />
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 relative group hover:border-zinc-700 transition-colors">
                <div className="absolute -left-3 top-6 bg-brand-indigo text-white text-[10px] font-bold px-2 py-1 rounded rotate-[-90deg]">BODY</div>
                <textarea 
                  className="w-full bg-transparent text-zinc-200 resize-none focus:outline-none min-h-[120px]"
                  defaultValue={script.body}
                />
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 relative group hover:border-zinc-700 transition-colors">
                <div className="absolute -left-3 top-6 bg-green-500 text-black text-[10px] font-bold px-2 py-1 rounded rotate-[-90deg]">CTA</div>
                <textarea 
                  className="w-full bg-transparent text-zinc-200 resize-none focus:outline-none min-h-[40px]"
                  defaultValue={script.cta}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wider">Hashtags</label>
                <div className="flex flex-wrap gap-2">
                  {script.hashtags.map(tag => (
                    <span key={tag} className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full text-sm font-medium border border-zinc-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};