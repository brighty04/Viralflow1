import React, { useState, useEffect } from 'react';
import { 
  Play, Pause, Upload, Download, Wand2, Type, 
  Image as ImageIcon, CheckCircle2, RefreshCw, X
} from 'lucide-react';
import { VideoIdea } from '../types';

interface EditorProps {
  initialIdea: VideoIdea | null;
  onClearIdea: () => void;
}

export const Editor: React.FC<EditorProps> = ({ initialIdea, onClearIdea }) => {
  const [activeTab, setActiveTab] = useState<'generate' | 'upload'>('generate');
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultReady, setResultReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-fill prompt if coming from AI Coach
  useEffect(() => {
    if (initialIdea) {
      setPrompt(`Title: ${initialIdea.title}\nScript: ${initialIdea.script}`);
      setActiveTab('generate');
    }
  }, [initialIdea]);

  const handleGenerate = () => {
    setIsProcessing(true);
    // Simulate generation
    setTimeout(() => {
      setIsProcessing(false);
      setResultReady(true);
    }, 3000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsProcessing(true);
      // Simulate upload and processing
      setTimeout(() => {
        setIsProcessing(false);
        setResultReady(true);
        setActiveTab('upload');
      }, 2000);
    }
  };

  return (
    <div className="h-full flex flex-col md:flex-row bg-zinc-950 text-white">
      
      {/* Left Panel: Inputs */}
      <div className="w-full md:w-[400px] border-r border-zinc-800 flex flex-col bg-brand-surface">
        <div className="p-6 border-b border-zinc-800">
           <h2 className="text-xl font-bold flex items-center">
             <Wand2 className="mr-2 text-brand-indigo" /> Shorts Generator
           </h2>
        </div>

        <div className="flex border-b border-zinc-800">
           <button 
             onClick={() => setActiveTab('generate')}
             className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'generate' ? 'text-white border-b-2 border-brand-indigo bg-zinc-800/50' : 'text-zinc-500 hover:text-zinc-300'}`}
           >
             Text to Video
           </button>
           <button 
             onClick={() => setActiveTab('upload')}
             className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'upload' ? 'text-white border-b-2 border-brand-indigo bg-zinc-800/50' : 'text-zinc-500 hover:text-zinc-300'}`}
           >
             Upload & Enhance
           </button>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'generate' ? (
            <div className="space-y-6">
              {initialIdea && (
                 <div className="bg-brand-indigo/10 border border-brand-indigo/20 rounded-lg p-3 flex justify-between items-start mb-2">
                    <span className="text-xs text-brand-indigo font-medium">Using prompt from AI Coach</span>
                    <button onClick={() => { onClearIdea(); setPrompt(''); }} className="text-brand-indigo hover:text-white"><X size={14}/></button>
                 </div>
              )}
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Prompt / Script</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full h-48 bg-zinc-900 border border-zinc-700 rounded-xl p-4 text-sm focus:outline-none focus:border-brand-indigo resize-none"
                  placeholder="Paste your script or describe the video you want..."
                />
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-medium text-zinc-400">Style Settings</label>
                <div className="grid grid-cols-2 gap-3">
                   <div className="bg-zinc-900 border border-zinc-700 p-3 rounded-lg text-center cursor-pointer hover:border-brand-indigo">
                      <div className="text-xs font-bold mb-1">Stock + AI</div>
                   </div>
                   <div className="bg-zinc-900 border border-zinc-700 p-3 rounded-lg text-center cursor-pointer hover:border-brand-indigo">
                      <div className="text-xs font-bold mb-1">Animation</div>
                   </div>
                </div>
              </div>
              <button 
                onClick={handleGenerate}
                disabled={!prompt || isProcessing}
                className="w-full bg-brand-indigo hover:bg-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-500/20 disabled:opacity-50 transition-all"
              >
                {isProcessing ? 'Generating Magic...' : 'Generate Short'}
              </button>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-zinc-700 rounded-xl bg-zinc-900/30 p-8 text-center">
               <Upload size={48} className="text-zinc-600 mb-4" />
               <p className="text-sm text-zinc-400 mb-6">Drag and drop your video here, or click to browse.</p>
               <input 
                  type="file" 
                  accept="video/*" 
                  className="hidden" 
                  id="video-upload"
                  onChange={handleFileUpload}
               />
               <label 
                  htmlFor="video-upload"
                  className="bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-2 rounded-lg cursor-pointer transition-colors"
               >
                  Select File
               </label>
            </div>
          )}
        </div>
      </div>

      {/* Right Panel: Preview & Tools */}
      <div className="flex-1 flex flex-col bg-zinc-950 relative">
         {isProcessing ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-20 backdrop-blur-sm">
               <div className="w-16 h-16 border-4 border-brand-indigo border-t-transparent rounded-full animate-spin mb-4"></div>
               <h3 className="text-xl font-bold animate-pulse">Creating your masterpiece...</h3>
               <p className="text-zinc-400 text-sm mt-2">Generating subtitles, thumbnails, and visuals.</p>
            </div>
         ) : !resultReady ? (
            <div className="h-full flex items-center justify-center opacity-30">
               <div className="text-center">
                  <Play size={64} className="mx-auto mb-4" />
                  <p>Preview will appear here</p>
               </div>
            </div>
         ) : (
            <div className="flex-1 flex">
               {/* Video Player Area */}
               <div className="flex-1 flex items-center justify-center p-8 bg-black">
                  <div className="relative aspect-[9/16] h-full max-h-[600px] bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
                     <img src="https://picsum.photos/400/800" className="w-full h-full object-cover opacity-90" />
                     {/* Overlay Captions */}
                     <div className="absolute bottom-32 left-0 right-0 px-6 text-center">
                        <span className="bg-black/60 text-yellow-400 text-xl font-black px-2 py-1 uppercase rounded box-decoration-clone leading-relaxed">
                           {prompt ? prompt.substring(0, 30) : "Your viral caption goes here..."}
                        </span>
                     </div>
                     
                     {/* Controls */}
                     <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/20">
                        <button 
                           onClick={() => setIsPlaying(!isPlaying)}
                           className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30"
                        >
                           {isPlaying ? <Pause size={32} fill="white" className="text-white" /> : <Play size={32} fill="white" className="text-white ml-1" />}
                        </button>
                     </div>
                  </div>
               </div>

               {/* Right Toolbar for Result */}
               <div className="w-64 border-l border-zinc-800 bg-brand-surface p-4 flex flex-col gap-6">
                  <div>
                     <h3 className="text-xs font-bold text-zinc-500 uppercase mb-3 flex items-center gap-2">
                        <Type size={14} /> Captions
                     </h3>
                     <div className="space-y-2">
                        <div className="bg-zinc-800 p-2 rounded text-xs border border-brand-indigo text-center cursor-pointer">Hormozi Style</div>
                        <div className="bg-zinc-800 p-2 rounded text-xs border border-zinc-700 text-center cursor-pointer hover:border-zinc-500">Classic</div>
                     </div>
                  </div>

                  <div>
                     <h3 className="text-xs font-bold text-zinc-500 uppercase mb-3 flex items-center gap-2">
                        <ImageIcon size={14} /> Thumbnail
                     </h3>
                     <div className="aspect-[9/16] bg-zinc-800 rounded overflow-hidden mb-2 relative group cursor-pointer">
                        <img src="https://picsum.photos/200/350?random=5" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <RefreshCw size={16} />
                        </div>
                     </div>
                     <button className="w-full py-1.5 bg-zinc-800 text-xs rounded hover:bg-zinc-700">Regenerate</button>
                  </div>

                  <div className="mt-auto pt-6 border-t border-zinc-800">
                     <button className="w-full bg-white text-black font-bold py-3 rounded-xl flex items-center justify-center hover:bg-zinc-200 transition-colors">
                        <Download size={18} className="mr-2" /> Download
                     </button>
                  </div>
               </div>
            </div>
         )}
      </div>
    </div>
  );
};