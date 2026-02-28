import React, { useState } from 'react';
import { 
  Zap, CheckCircle2, Play, BarChart3, Bot, Globe, 
  ArrowRight, X, ChevronDown, ChevronUp, Star, Layout, 
  Cpu, Youtube, Instagram, Twitter, Linkedin
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLogin }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-brand-indigo/30">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
             <div className="w-8 h-8 bg-gradient-to-br from-brand-indigo to-brand-pink rounded-lg flex items-center justify-center">
                <Zap size={18} className="text-white fill-current" />
             </div>
             <span className="text-xl font-bold tracking-tight">ViralFlow AI</span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <button onClick={onLogin} className="hover:text-white transition-colors">Login</button>
            <button 
              onClick={onGetStarted}
              className="bg-white text-black px-4 py-2 rounded-lg hover:bg-zinc-200 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-indigo/20 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-brand-pink/10 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center space-x-2 bg-zinc-900/50 border border-zinc-800 rounded-full px-4 py-1.5 mb-8 animate-fadeIn">
            <span className="flex h-2 w-2 rounded-full bg-brand-pink"></span>
            <span className="text-sm text-zinc-300 font-medium">V2.0 is now live</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
            Automate Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo to-brand-pink">Viral Success</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop guessing what goes viral. ViralFlow AI analyzes millions of data points to generate, script, and edit high-retention Shorts in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 bg-white text-black rounded-xl font-bold text-lg hover:bg-zinc-200 transition-all flex items-center justify-center group"
            >
              Start For Free
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-zinc-900 border border-zinc-800 text-white rounded-xl font-bold text-lg hover:bg-zinc-800 transition-all flex items-center justify-center">
              <Play className="mr-2" size={20} />
              Watch Demo
            </button>
          </div>
          
          {/* Hero Image/Mockup */}
          <div className="mt-20 relative mx-auto max-w-5xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-indigo to-brand-pink rounded-2xl blur opacity-30"></div>
            <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl aspect-[16/9] overflow-hidden shadow-2xl">
               {/* Abstract UI Mockup */}
               <div className="absolute inset-0 bg-zinc-950 flex">
                  <div className="w-64 border-r border-zinc-800 p-4 space-y-4 hidden md:block">
                     <div className="h-8 bg-zinc-800 rounded w-3/4"></div>
                     <div className="h-4 bg-zinc-900 rounded w-full"></div>
                     <div className="h-4 bg-zinc-900 rounded w-5/6"></div>
                     <div className="h-4 bg-zinc-900 rounded w-4/6"></div>
                  </div>
                  <div className="flex-1 p-8 flex flex-col items-center justify-center">
                     <div className="w-full max-w-lg aspect-video bg-zinc-900 rounded-xl border border-zinc-800 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/10 to-transparent"></div>
                        <Bot size={48} className="text-zinc-700" />
                        
                        {/* Floating elements */}
                        <div className="absolute top-4 right-4 bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/20">
                           Viral Score: 98
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 h-12 bg-zinc-800/80 backdrop-blur rounded flex items-center px-4">
                           <div className="h-2 w-full bg-zinc-700 rounded-full overflow-hidden">
                              <div className="h-full bg-brand-indigo w-2/3"></div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="py-10 border-y border-white/5 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-8">Trusted by creators with 100M+ views</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale">
            {/* Simple Text Placeholders for Logos to avoid external dependencies or SVGs that are too large */}
            <span className="text-xl font-bold text-white">TECH<span className="font-light">MIND</span></span>
            <span className="text-xl font-bold text-white">CREATOR<span className="text-zinc-600">LABS</span></span>
            <span className="text-xl font-bold text-white flex items-center"><div className="w-4 h-4 bg-white rounded-full mr-1"></div>CIRCLE</span>
            <span className="text-xl font-bold text-white">VIRAL<span className="italic font-serif">NATION</span></span>
            <span className="text-xl font-bold text-white">SHORTS<span className="text-brand-indigo">AI</span></span>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why top creators choose ViralFlow</h2>
            <p className="text-zinc-400 text-lg">We don't just edit videos. We analyze the algorithm to predict what will work before you even hit record.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: BarChart3, 
                title: "Data-Driven Strategy", 
                desc: "Stop guessing. Our AI analyzes real-time trends to tell you exactly what topics are about to blow up." 
              },
              { 
                icon: Zap, 
                title: "10x Production Speed", 
                desc: "Turn a single idea into a fully edited, captioned, and polished Short in under 60 seconds." 
              },
              { 
                icon: CheckCircle2, 
                title: "Guaranteed Retention", 
                desc: "Our scripts are engineered with psychological hooks that keep viewers watching until the very last second." 
              }
            ].map((feature, i) => (
              <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl hover:bg-zinc-900 transition-colors">
                <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center mb-6 text-brand-indigo">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-zinc-950 border-t border-white/5">
         <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Everything you need to go viral</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               {/* Big Feature Left */}
               <div className="md:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 relative overflow-hidden group">
                  <div className="relative z-10">
                     <h3 className="text-2xl font-bold mb-4">AI Script Writer</h3>
                     <p className="text-zinc-400 max-w-md">Instantly generate scripts with perfect pacing, viral hooks, and calls-to-action tailored to your niche.</p>
                  </div>
                  <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-indigo/10 rounded-tl-full blur-2xl group-hover:bg-brand-indigo/20 transition-colors"></div>
                  {/* Mock UI Element */}
                  <div className="absolute right-[-20px] bottom-[-20px] md:right-8 md:bottom-8 w-64 bg-black border border-zinc-800 p-4 rounded-xl shadow-2xl rotate-[-5deg] group-hover:rotate-0 transition-transform">
                     <div className="flex gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-red-500"></div>
                        <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                     </div>
                     <div className="space-y-2">
                        <div className="h-2 bg-zinc-800 rounded w-full"></div>
                        <div className="h-2 bg-zinc-800 rounded w-5/6"></div>
                        <div className="h-2 bg-zinc-800 rounded w-4/6"></div>
                     </div>
                  </div>
               </div>

               {/* Tall Feature Right */}
               <div className="md:row-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden group">
                  <div className="relative z-10">
                     <div className="w-12 h-12 bg-brand-pink/20 text-brand-pink rounded-xl flex items-center justify-center mb-6">
                        <Layout size={24} />
                     </div>
                     <h3 className="text-2xl font-bold mb-4">Auto-Editor</h3>
                     <p className="text-zinc-400">Our engine automatically selects stock footage, adds dynamic captions, and syncs music beats to your voiceover.</p>
                  </div>
                  <div className="mt-8 relative aspect-[9/16] bg-black border border-zinc-800 rounded-xl overflow-hidden shadow-2xl mx-auto w-3/4">
                     <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="fill-white" size={48} />
                     </div>
                  </div>
               </div>

               {/* Small Feature 1 */}
               <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 group hover:border-brand-indigo/50 transition-colors">
                  <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                     <Bot size={20} className="text-brand-indigo" /> Voice Cloning
                  </h3>
                  <p className="text-zinc-400 text-sm">Clone your own voice or choose from our library of ultra-realistic AI narrators.</p>
               </div>

               {/* Small Feature 2 */}
               <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 group hover:border-brand-pink/50 transition-colors">
                  <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                     <Globe size={20} className="text-brand-pink" /> Multi-Language
                  </h3>
                  <p className="text-zinc-400 text-sm">Automatically translate and dub your content into 30+ languages to reach a global audience.</p>
               </div>
            </div>
         </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-black relative">
         <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">From Idea to Upload in 3 Steps</h2>
            
            <div className="grid md:grid-cols-3 gap-8 relative">
               {/* Connecting Line (Desktop) */}
               <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-zinc-800 via-brand-indigo to-zinc-800 z-0"></div>

               {[
                  { step: "01", title: "Choose a Topic", desc: "Select a trending topic from our daily AI-curated list or input your own idea." },
                  { step: "02", title: "AI Generation", desc: "Watch as ViralFlow writes the script, generates visuals, and clones your voice." },
                  { step: "03", title: "Review & Post", desc: "Make quick tweaks in our editor and schedule directly to YouTube Shorts." }
               ].map((item, i) => (
                  <div key={i} className="relative z-10 text-center">
                     <div className="w-24 h-24 bg-zinc-900 border-4 border-black rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-brand-indigo shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                        {item.step}
                     </div>
                     <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                     <p className="text-zinc-400">{item.desc}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Compare Section */}
      <section className="py-24 bg-zinc-950 border-y border-white/5">
         <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Stop wasting time editing</h2>
            
            <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                  <thead>
                     <tr className="border-b border-zinc-800">
                        <th className="py-6 px-4 text-zinc-500 font-medium w-1/3">Feature</th>
                        <th className="py-6 px-4 bg-brand-indigo/10 text-brand-indigo font-bold text-lg rounded-t-xl w-1/3">ViralFlow AI</th>
                        <th className="py-6 px-4 text-zinc-400 font-medium w-1/3">Traditional Editors</th>
                     </tr>
                  </thead>
                  <tbody className="text-sm md:text-base">
                     {[
                        { label: "Production Time", us: "60 Seconds", them: "2-4 Hours" },
                        { label: "Viral Prediction", us: "AI Powered", them: "Guesswork" },
                        { label: "Script Writing", us: "Instant", them: "Manual" },
                        { label: "Stock Footage", us: "Auto-Matched", them: "Manual Search" },
                        { label: "Cost Per Video", us: "< $1.00", them: "$50 - $150" },
                     ].map((row, i) => (
                        <tr key={i} className="border-b border-zinc-800/50">
                           <td className="py-4 px-4 font-medium">{row.label}</td>
                           <td className="py-4 px-4 bg-brand-indigo/5 text-white font-bold">{row.us}</td>
                           <td className="py-4 px-4 text-zinc-500">{row.them}</td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </section>

      {/* Integrations */}
      <section className="py-20 bg-black overflow-hidden">
         <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-2xl font-bold mb-12 text-zinc-300">Seamlessly integrated with your favorite platforms</h2>
            <div className="flex justify-center items-center gap-12 md:gap-24 flex-wrap">
               <div className="flex flex-col items-center gap-4 group">
                  <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center border border-zinc-800 group-hover:border-red-500 transition-colors">
                     <Youtube size={32} className="text-red-500" />
                  </div>
                  <span className="text-sm font-medium text-zinc-500">YouTube</span>
               </div>
               <div className="flex flex-col items-center gap-4 group">
                  <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center border border-zinc-800 group-hover:border-pink-500 transition-colors">
                     <Instagram size={32} className="text-pink-500" />
                  </div>
                  <span className="text-sm font-medium text-zinc-500">Instagram</span>
               </div>
               <div className="flex flex-col items-center gap-4 group">
                  <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center border border-zinc-800 group-hover:border-white transition-colors">
                     <span className="text-2xl font-bold">Tk</span>
                  </div>
                  <span className="text-sm font-medium text-zinc-500">TikTok</span>
               </div>
               <div className="flex flex-col items-center gap-4 group">
                  <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center border border-zinc-800 group-hover:border-blue-400 transition-colors">
                     <Twitter size={32} className="text-blue-400" />
                  </div>
                  <span className="text-sm font-medium text-zinc-500">X / Twitter</span>
               </div>
            </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-zinc-950 border-t border-white/5">
         <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Don't take our word for it</h2>
            <div className="grid md:grid-cols-3 gap-8">
               {[
                  { name: "Alex Hormozi", role: "Entrepreneur", text: "Speed is king. ViralFlow lets us test 10x more content concepts without hiring a massive team." },
                  { name: "Sarah Jenkins", role: "Tech Creator (1.2M Subs)", text: "The retention analytics are scary accurate. I fixed one hook based on the AI advice and the video did 5M views." },
                  { name: "Mark D.", role: "Faceless Channel Owner", text: "I run 4 channels with this. It handles everything from scripting to editing. Literally a money printer." }
               ].map((t, i) => (
                  <div key={i} className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 relative">
                     <div className="flex text-yellow-500 mb-4">
                        {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                     </div>
                     <p className="text-zinc-300 mb-6 leading-relaxed">"{t.text}"</p>
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-zinc-700 rounded-full"></div>
                        <div>
                           <div className="font-bold text-white">{t.name}</div>
                           <div className="text-xs text-zinc-500">{t.role}</div>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-black">
         <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">Simple, Transparent Pricing</h2>
            <p className="text-center text-zinc-400 mb-16">Start for free, scale as you grow.</p>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
               {/* Free */}
               <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
                  <div className="text-xl font-bold mb-2">Starter</div>
                  <div className="text-4xl font-bold mb-6">$0</div>
                  <ul className="space-y-4 mb-8 text-zinc-400">
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} /> 3 AI Videos / mo</li>
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} /> Basic Analytics</li>
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} /> Watermarked Exports</li>
                  </ul>
                  <button onClick={onGetStarted} className="w-full py-3 bg-zinc-800 text-white rounded-xl font-medium hover:bg-zinc-700 transition-colors">
                     Start Free
                  </button>
               </div>

               {/* Pro */}
               <div className="bg-zinc-900 border-2 border-brand-indigo rounded-2xl p-8 relative transform md:-translate-y-4">
                  <div className="absolute top-0 right-0 bg-brand-indigo text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-lg">POPULAR</div>
                  <div className="text-xl font-bold mb-2 text-brand-indigo">Pro Creator</div>
                  <div className="text-4xl font-bold mb-6">$29<span className="text-lg text-zinc-500 font-normal">/mo</span></div>
                  <ul className="space-y-4 mb-8 text-zinc-300">
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-indigo" /> 30 AI Videos / mo</li>
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-indigo" /> Advanced Viral Predictions</li>
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-indigo" /> No Watermark</li>
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-indigo" /> 4K Export</li>
                  </ul>
                  <button onClick={onGetStarted} className="w-full py-3 bg-brand-indigo text-white rounded-xl font-bold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20">
                     Get Pro
                  </button>
               </div>

               {/* Agency */}
               <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
                  <div className="text-xl font-bold mb-2">Agency</div>
                  <div className="text-4xl font-bold mb-6">$99<span className="text-lg text-zinc-500 font-normal">/mo</span></div>
                  <ul className="space-y-4 mb-8 text-zinc-400">
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} /> Unlimited Videos</li>
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} /> Team Collaboration</li>
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} /> API Access</li>
                     <li className="flex items-center gap-2"><CheckCircle2 size={16} /> Dedicated Support</li>
                  </ul>
                  <button onClick={onGetStarted} className="w-full py-3 bg-zinc-800 text-white rounded-xl font-medium hover:bg-zinc-700 transition-colors">
                     Contact Sales
                  </button>
               </div>
            </div>
         </div>
      </section>

      {/* Resources Section */}
      <section className="py-24 bg-zinc-950 border-t border-white/5">
         <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">Learn to master the algorithm</h2>
            <div className="grid md:grid-cols-2 gap-8">
               <div className="group cursor-pointer">
                  <div className="aspect-video bg-zinc-800 rounded-2xl overflow-hidden mb-4 relative">
                     <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors"></div>
                     <img src="https://picsum.photos/600/350?random=10" alt="Guide" className="w-full h-full object-cover" />
                     <div className="absolute bottom-4 left-4 right-4 text-left">
                        <span className="bg-brand-indigo text-white text-xs px-2 py-1 rounded mb-2 inline-block">Guide</span>
                        <h3 className="text-xl font-bold">The Ultimate Guide to YouTube Shorts in 2024</h3>
                     </div>
                  </div>
               </div>
               <div className="group cursor-pointer">
                  <div className="aspect-video bg-zinc-800 rounded-2xl overflow-hidden mb-4 relative">
                     <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors"></div>
                     <img src="https://picsum.photos/600/350?random=11" alt="Guide" className="w-full h-full object-cover" />
                     <div className="absolute bottom-4 left-4 right-4 text-left">
                        <span className="bg-brand-pink text-white text-xs px-2 py-1 rounded mb-2 inline-block">Case Study</span>
                        <h3 className="text-xl font-bold">How TechDaily gained 200k subs in 3 months</h3>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-black">
         <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
               {[
                  { q: "Can I use my own footage?", a: "Yes! You can upload your own clips and our AI will edit them to the beat of the music and add captions automatically." },
                  { q: "Is the music copyright free?", a: "Absolutely. We provide a library of royalty-free music that is safe to use on YouTube, TikTok, and Instagram." },
                  { q: "Can I cancel anytime?", a: "Yes, there are no long-term contracts. You can cancel your subscription at any time from your dashboard." },
                  { q: "Does it support other languages?", a: "ViralFlow supports over 30 languages for both script generation and voiceovers." }
               ].map((item, i) => (
                  <div key={i} className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/50">
                     <button 
                        onClick={() => toggleFaq(i)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left font-medium hover:bg-zinc-900 transition-colors"
                     >
                        {item.q}
                        {openFaq === i ? <ChevronUp size={20} className="text-zinc-500" /> : <ChevronDown size={20} className="text-zinc-500" />}
                     </button>
                     {openFaq === i && (
                        <div className="px-6 py-4 text-zinc-400 border-t border-zinc-800/50 text-sm leading-relaxed">
                           {item.a}
                        </div>
                     )}
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-b from-black to-brand-indigo/20"></div>
         <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to dominate the feed?</h2>
            <p className="text-xl text-zinc-300 mb-12">Join 50,000+ creators using ViralFlow AI to build their empire.</p>
            <button 
              onClick={onGetStarted}
              className="px-10 py-5 bg-white text-black rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
               Get Started for Free
            </button>
         </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-zinc-900 text-zinc-500 text-sm">
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
               <div className="flex items-center space-x-2 text-white mb-4">
                  <Zap size={18} className="text-brand-indigo" />
                  <span className="font-bold">ViralFlow AI</span>
               </div>
               <p className="mb-4">Automating the creator economy with artificial intelligence.</p>
               <div className="flex space-x-4">
                  <Twitter size={18} className="hover:text-white cursor-pointer" />
                  <Linkedin size={18} className="hover:text-white cursor-pointer" />
                  <Instagram size={18} className="hover:text-white cursor-pointer" />
               </div>
            </div>
            <div>
               <h4 className="text-white font-bold mb-4">Product</h4>
               <ul className="space-y-2">
                  <li className="hover:text-white cursor-pointer">Features</li>
                  <li className="hover:text-white cursor-pointer">Pricing</li>
                  <li className="hover:text-white cursor-pointer">Case Studies</li>
                  <li className="hover:text-white cursor-pointer">Reviews</li>
               </ul>
            </div>
            <div>
               <h4 className="text-white font-bold mb-4">Resources</h4>
               <ul className="space-y-2">
                  <li className="hover:text-white cursor-pointer">Blog</li>
                  <li className="hover:text-white cursor-pointer">Community</li>
                  <li className="hover:text-white cursor-pointer">Help Center</li>
                  <li className="hover:text-white cursor-pointer">API Docs</li>
               </ul>
            </div>
            <div>
               <h4 className="text-white font-bold mb-4">Company</h4>
               <ul className="space-y-2">
                  <li className="hover:text-white cursor-pointer">About Us</li>
                  <li className="hover:text-white cursor-pointer">Careers</li>
                  <li className="hover:text-white cursor-pointer">Legal</li>
                  <li className="hover:text-white cursor-pointer">Contact</li>
               </ul>
            </div>
         </div>
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-900">
            <p>&copy; 2024 ViralFlow AI Inc. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
               <span className="hover:text-white cursor-pointer">Privacy Policy</span>
               <span className="hover:text-white cursor-pointer">Terms of Service</span>
            </div>
         </div>
      </footer>
    </div>
  );
};